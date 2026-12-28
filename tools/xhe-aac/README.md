# xHE-AAC decoder

`public/xhe-aac/` holds a small WebAssembly decoder for xHE-AAC (USAC) audio.
The ffmpeg.wasm core is based on FFmpeg 5.1, which cannot read it, and videos
saved from Instagram and Facebook often use it.

It is FFmpeg (LGPL 2.1 or later) built with only the AAC decoder and the
MP4/AAC readers, plus `decode.c` from this folder.

- FFmpeg commit: `17390c2aafca07f5706fd072cc947e185706e8ee`
- Emscripten: 7.0.5

```sh
../ffmpeg/configure --cc=emcc --cxx=em++ --ar=emar --ranlib=emranlib --nm=emnm \
  --target-os=none --arch=x86_32 --enable-cross-compile --disable-everything \
  --disable-asm --disable-x86asm --disable-inline-asm --disable-stripping \
  --disable-programs --disable-doc --disable-network --disable-autodetect \
  --disable-pthreads --disable-avdevice --disable-avfilter --disable-swscale \
  --enable-swresample --enable-decoder=aac --enable-demuxer=mov,aac \
  --enable-parser=aac --enable-protocol=file --extra-cflags=-Os --extra-ldflags=-Os
emmake make
emcc -Os decode.c -I. -I../ffmpeg libavformat/libavformat.a libavcodec/libavcodec.a \
  libswresample/libswresample.a libavutil/libavutil.a -o xhe-aac.js \
  -sMODULARIZE -sEXPORT_ES6 -sENVIRONMENT=web,worker,node -sALLOW_MEMORY_GROWTH \
  -sMAXIMUM_MEMORY=2GB -sEXPORTED_FUNCTIONS=_decode_to_wav \
  -sEXPORTED_RUNTIME_METHODS=ccall,FS -sDYNAMIC_EXECUTION=0
```
