import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

// Security headers applied to every response the Worker returns.
// script-src needs 'unsafe-inline' (the pre-hydration theme script and the
// framework's hydration payload are inline) and blob: (ffmpeg.wasm core +
// pdf.js worker are loaded from object URLs). 'wasm-unsafe-eval' lets the
// WebAssembly engines compile, and the two jsdelivr folders hold the OCR worker
// and its core. If you upgrade tesseract.js, update both versions here.
// connect-src lists the only
// third-party origins the app ever contacts: the ffmpeg core on unpkg the
// OCR engine/language data and the background-removal model. Everything else stays on-device.
const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net/npm/tesseract.js@v7.0.0/ https://cdn.jsdelivr.net/npm/tesseract.js-core@v7.0.0/",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' blob: data: https://unpkg.com https://cdn.jsdelivr.net https://tessdata.projectnaptha.com https://staticimgly.com",
    "worker-src 'self' blob:",
    "child-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; "),
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

function withSecurityHeaders(response: Response): Response {
  if (response.headers.has("content-security-policy")) return response;
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// The Chrome extension zip is 60 MB and Cloudflare serves files up to 25 MB, so it is
// stored in parts (public/extension-files) and joined here while it downloads.
const ZIP_PATH = "/toolt-extension.zip";
const ZIP_PARTS = ["part-0", "part-1", "part-2"];
const ZIP_SIZE = 59828604;

type AssetsEnv = { ASSETS?: { fetch: (request: Request) => Promise<Response> } };

async function extensionZip(request: Request): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
  }
  const headers = {
    "content-type": "application/zip",
    "content-disposition": 'attachment; filename="Toolt-extension.zip"',
    "content-length": String(ZIP_SIZE),
    "cache-control": "public, max-age=3600",
  };
  if (request.method === "HEAD") return new Response(null, { headers });

  // Nitro keeps the Worker's bindings here and does not pass them to this entry.
  const assets = (globalThis as unknown as { __env__?: AssetsEnv }).__env__?.ASSETS;
  if (!assets) return new Response("The download is not available right now.", { status: 503 });
  const parts = await Promise.all(
    ZIP_PARTS.map((name) => {
      const part = new Request(new URL(`/extension-files/${name}`, request.url));
      return assets.fetch(part);
    }),
  );
  if (parts.some((p) => !p.ok || !p.body)) {
    return new Response("The download is not available right now.", { status: 503 });
  }
  const Fixed = (
    globalThis as unknown as {
      FixedLengthStream?: new (size: number) => TransformStream<Uint8Array, Uint8Array>;
    }
  ).FixedLengthStream;
  const { readable, writable } = Fixed ? new Fixed(ZIP_SIZE) : new TransformStream();
  void (async () => {
    try {
      for (const p of parts) await p.body!.pipeTo(writable, { preventClose: true });
      await writable.close();
    } catch {
      // The visitor cancelled the download.
      await writable.abort().catch(() => undefined);
    }
  })();
  return new Response(readable, { headers });
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} - try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: withSecurityHeaders(
      new Response(null, { headers: { "content-type": "text/html; charset=utf-8" } }),
    ).headers,
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (new URL(request.url).pathname === ZIP_PATH) {
        return withSecurityHeaders(await extensionZip(request));
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
          ...SECURITY_HEADERS,
        },
      });
    }
  },
};
