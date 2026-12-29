# Changelog

## 29 December 2026

- New page: [To_olT for Chrome](https://toolt.sdxrnx.xyz/extension), the right-click extension, with its download and install steps.
- To_olT for Chrome 1.1: ID photo, copy text, hide private info and product photos.
- To_olT for Chrome 1.0.1: saving keeps full quality, and cut-outs have cleaner edges.

## 27 December 2026

Every one of the 175 tools was run on the live site with real files. 15 failed on
every file and 24 more finished with wrong or incomplete results. All are fixed.

### Tools that did not work

- **All video and audio tools** failed with "failed to import ffmpeg-core.js". The site loaded the UMD build of the engine; its worker needs the ESM build.
- **OCR for images and PDFs** was blocked by the site's Content-Security-Policy.
- **Remove background** was blocked by the same policy. It now runs in its own worker, so the page stays responsive and never needs `unsafe-eval`.
- **HEIC to JPG/PNG** never finished. It now uses `heic-to` instead of `heic2any`.
- **Remove blank pages** crashed on every PDF. It also keeps scanned pages now.

### Video and audio

- Videos with xHE-AAC sound, common in files saved from social apps, now convert. A small decoder loads only when a file needs it (see `tools/xhe-aac`).
- MP4 is the default video output, with settings that upload sites accept.
- WEBM output is VP8 + Vorbis, because the engine's VP9 and Opus encoders crash.
- First frame to JPG no longer hangs on large videos.
- After a crash the engine restarts, and errors say what went wrong.

### Wrong results

- **PDF:** pages per sheet kept only page 1; the watermark ran off the page.
- **Text and Word to PDF:** failed on Arabic, Chinese, emoji and tabs. Text outside the built-in PDF fonts is now drawn as page images, so it isn't selectable.
- **Spreadsheets:** accented and Arabic text in CSV files was garbled, and codes such as `0055` lost their zeros.
- **Images:** clear areas turned black in JPG and BMP; blur left see-through edges.
- **Data:** invalid XML from JSON arrays, dropped XML attributes, `[object Object]` in CSV, SQL and table output, CSV merge that mixed up columns, nested JSON Lines arrays and extra spaces in formatted XML.
- **Documents:** contact, calendar and map CSVs had no column names, CSV contacts came out empty, GPX names were lost, SAMI subtitles had wrong end times, ASS subtitles lost spaces after commas, HTML to text included the page title, and notebook output was mixed into the code.
- **Developer:** cron now lists the promised next five runs, and stripping CSS prefixes catches every declaration.
- **Calculators:** an empty aspect-ratio field no longer shows Infinity.
