---
name: yt-extract-tool
description: "Durable YouTube page extractor via curl — title, description, views, chapters, keywords. No browser needed."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [youtube, extraction, tool]
    category: tool
---

# yt_extract — durable YouTube page extractor

## Problem
Browser evaluate dies on YouTube pages; the old fallback was a throwaway /tmp/yt_desc.py that reboot-wipes destroyed.

## Permanent tool
`/Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py` (in repo — survives reboots).

## Usage
- Text: `python3 tools/yt_extract.py <url_or_id>` → title, channel, views, publish date, description (2000 chars), chapters
- JSON: `python3 tools/yt_extract.py <url> --json` → machine-readable incl. keywords, lengthSeconds, chapters
- Offline: `python3 tools/yt_extract.py --file saved.html --json`

## How it works
1. Accepts full URL, youtu.be, shorts, or bare 11-char video ID.
2. curl fetch with desktop UA + consent cookie (browser evaluate is what dies on YouTube).
3. Extracts ytInitialPlayerResponse / ytInitialData with a balanced-brace scanner.
4. videoDetails (title/author/shortDescription/viewCount/keywords) + microformat publishDate + chapterRenderer walk for chapters.

## Gotchas
- Quote URLs in zsh — bare `?` triggers 'no matches found'.
- Missing ytInitial blobs → exits 1 with ok:false JSON (consent page or fetch fail).

## Verified 2026-12-25
- dQw4w9WgXcQ text mode: full description + views 1,849,742,661
- 8jPQjjsBbIc JSON mode: 7 chapters with timestamps
- py_compile SYNTAX_OK
