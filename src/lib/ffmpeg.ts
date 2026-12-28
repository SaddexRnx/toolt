// Lazy singleton loader for ffmpeg.wasm (single-threaded core - no COOP/COEP needed).
//
// The ~30 MB core is fetched from unpkg (immutable version URL) rather than
// bundled. For safety we hash both artifacts with SHA-384 and compare
// against pinned digests: this is fetch()-equivalent to <script integrity>
// and refuses to run tampered code if the CDN is ever compromised.
//
// If you upgrade CORE_VERSION, regenerate the digests:
//   curl -sfL <url> | openssl dgst -sha384 -binary | openssl base64 -A
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile } from "@ffmpeg/util";
import { withConcurrency, LIMITS } from "./limits";

const CORE_VERSION = "0.12.10";
// Must be the ESM build: the worker is a module worker and reads the default
// export, which the UMD build lacks ("failed to import ffmpeg-core.js").
const CORE_BASE = `https://unpkg.com/@ffmpeg/core@${CORE_VERSION}/dist/esm`;

// SHA-384 (base64) of the pinned CORE_VERSION artifacts. Computed once from
// the CDN - any drift means the file was replaced and we refuse to load it.
const INTEGRITY = {
  js: "9KlAmgHu5wDqdgQvFhQGZOtKdCwGcMppDhM/kBkUpZ5LS7KGuAHbE+NgtJQEf84i",
  wasm: "U1VDhkPYrM3wTCT4/vjSpSsKqG/UjljYrYCI4hBSJ02svbCkxuCi6U6u/peg5vpW",
} as const;

async function sha384Base64(bytes: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-384", bytes);
  let bin = "";
  const view = new Uint8Array(digest);
  for (let i = 0; i < view.length; i++) bin += String.fromCharCode(view[i]);
  return btoa(bin);
}

async function fetchWithIntegrity(url: string, expected: string, mime: string): Promise<string> {
  const res = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const bytes = await res.arrayBuffer();
  const actual = await sha384Base64(bytes);
  if (actual !== expected) {
    // Refuse to execute anything if the CDN payload doesn't match the pin.
    throw new Error(
      `Refusing to load ${url}: SHA-384 integrity check failed. Expected ${expected}, got ${actual}. This may indicate a compromised CDN.`,
    );
  }
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

let instance: FFmpeg | null = null;
let loading: Promise<FFmpeg> | null = null;

export async function getFFmpeg(): Promise<FFmpeg> {
  if (instance) return instance;
  if (loading) return loading;
  loading = (async () => {
    const ff = new FFmpeg();
    const [coreURL, wasmURL] = await Promise.all([
      fetchWithIntegrity(`${CORE_BASE}/ffmpeg-core.js`, INTEGRITY.js, "text/javascript"),
      fetchWithIntegrity(`${CORE_BASE}/ffmpeg-core.wasm`, INTEGRITY.wasm, "application/wasm"),
    ]);
    await ff.load({ coreURL, wasmURL });
    instance = ff;
    return ff;
  })();
  try {
    return await loading;
  } catch (e) {
    loading = null; // allow retry after failure
    throw e;
  }
}

/** After a WebAssembly crash the engine is unusable: drop it so the next run reloads. */
function resetFFmpeg() {
  instance?.terminate();
  instance = null;
  loading = null;
}

const stripExt = (name: string) => name.replace(/\.[^.]+$/, "");

/** Turn the ffmpeg log into one readable sentence. */
function explain(log: string[]): string {
  const text = log.join("\n");
  if (/does not contain any stream|matches no streams/i.test(text))
    return "This file does not contain the video or audio track this tool needs.";
  if (/moov atom not found|Invalid data found when processing input/i.test(text))
    return "This file is damaged or is not a real video/audio file.";
  const line = log.filter((l) => /error|invalid|unsupported|not implemented/i.test(l)).pop();
  return `Conversion failed${line ? `: ${line.trim().slice(0, 200)}` : "."}`;
}

/**
 * Run ffmpeg with the given args. Wrapped in a concurrency limiter so bulk
 * batches don't run the (single) FFmpeg instance from multiple callers at
 * the same time - that would corrupt its virtual filesystem.
 */
export async function runFFmpeg(
  file: File,
  args: (input: string, output: string) => string[],
  outputExt: string,
  outputMime: string,
  fallbackArgs?: (input: string, output: string) => string[],
): Promise<{ blob: Blob; filename: string }> {
  return withConcurrency(LIMITS.ffmpeg.key, LIMITS.ffmpeg.max, async () => {
    const ff = await getFFmpeg();
    // Fixed names: a user file called "out.mp4" must not collide with the output.
    const ext = file.name.match(/\.(\w{1,5})$/)?.[1].toLowerCase() ?? "bin";
    const inputName = `input.${ext}`;
    const outputName = `out.${outputExt.toLowerCase()}`;
    const files = [inputName, outputName];
    let log: string[] = [];
    const onLog = ({ message }: { message: string }) => {
      log.push(message);
      if (log.length > 400) log.splice(0, 200);
    };
    const exec = async (list: string[]) => {
      log = [];
      return (await ff.exec(["-y", ...list])) === 0;
    };
    ff.on("log", onLog);
    try {
      await ff.writeFile(inputName, await fetchFile(file));
      let ok = await exec(args(inputName, outputName));
      if (log.some((l) => /Audio object type 42/.test(l))) {
        // xHE-AAC audio: decode it separately, swap it in, then run again.
        const { decodeXheAac } = await import("./xhe-aac");
        files.push("audio.wav", "fixed.mkv");
        await ff.writeFile("audio.wav", await decodeXheAac(file));
        const swapped = await exec(
          `-i ${inputName} -i audio.wav -map 0:v? -map 1:a -c copy fixed.mkv`.split(" "),
        );
        ok = swapped && (await exec(args("fixed.mkv", outputName)));
        if (!ok && fallbackArgs) ok = await exec(fallbackArgs("fixed.mkv", outputName));
      } else if (!ok && fallbackArgs) {
        ok = await exec(fallbackArgs(inputName, outputName));
      }
      if (!ok) throw new Error(explain(log));
      const data = (await ff.readFile(outputName)) as Uint8Array;
      if (data.byteLength === 0) throw new Error(explain(log));
      const buf = new Uint8Array(data.byteLength);
      buf.set(data);
      return {
        blob: new Blob([buf.buffer as ArrayBuffer], { type: outputMime }),
        filename: `${stripExt(file.name)}.${outputExt.toLowerCase()}`,
      };
    } catch (error) {
      // The worker reports a crash as a plain string or a RuntimeError.
      if (/RuntimeError|out of bounds|out of memory|abort/i.test(String(error))) {
        resetFFmpeg();
        throw new Error(
          "The video engine ran out of memory or crashed on this file. Try a shorter or smaller one.",
          { cause: error },
        );
      }
      throw error;
    } finally {
      ff.off("log", onLog);
      if (instance === ff)
        for (const name of files) await ff.deleteFile(name).catch(() => undefined);
    }
  });
}
