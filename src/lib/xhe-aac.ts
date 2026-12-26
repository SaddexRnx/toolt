// xHE-AAC (USAC) fallback decoder, loaded only when a file needs it.
// The ffmpeg.wasm core cannot decode this format. Source: tools/xhe-aac.
type DecoderModule = {
  FS: {
    writeFile: (path: string, data: Uint8Array) => void;
    readFile: (path: string) => Uint8Array;
    unlink: (path: string) => void;
  };
  ccall: (name: string, ret: string, argTypes: string[], args: string[]) => number;
};

/** Decode the first audio track of an MP4/M4A/AAC file to a 16-bit WAV. */
export async function decodeXheAac(file: File): Promise<Uint8Array> {
  const url = "/xhe-aac/xhe-aac.js";
  const { default: createModule } = (await import(/* @vite-ignore */ url)) as {
    default: () => Promise<DecoderModule>;
  };
  // A fresh instance per file, so its memory is released afterwards.
  const mod = await createModule();
  mod.FS.writeFile("in", new Uint8Array(await file.arrayBuffer()));
  const samples = mod.ccall("decode_to_wav", "number", ["string", "string"], ["in", "out.wav"]);
  if (samples <= 0) throw new Error("This file's xHE-AAC audio track could not be decoded.");
  return mod.FS.readFile("out.wav");
}
