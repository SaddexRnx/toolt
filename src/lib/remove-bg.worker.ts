// Background removal runs in its own worker for two reasons: the page stays
// responsive, and one of the library's dependencies compiles small functions at
// run time, which the page's Content-Security-Policy forbids. This worker is a
// static asset without that policy, so the page itself never needs 'unsafe-eval'.
import { removeBackground } from "@imgly/background-removal";

self.onmessage = async (event: MessageEvent<Blob>) => {
  try {
    self.postMessage({ blob: await removeBackground(event.data) });
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : String(error) });
  }
};
