#!/usr/bin/env python3
"""yt_extract.py — durable YouTube page extractor (no browser needed).

Replaces the janky /tmp/yt_desc.py temp script (which died on reboot).
Fetches a YouTube watch page with curl (browser evaluate dies on YouTube),
then parses ytInitialData / ytInitialPlayerResponse for:
  - title, description, channel, upload date, view count
  - chapter timestamps (chapterRenderer blocks)
  - keywords

Usage:
  python3 yt_extract.py <video_url_or_id> [--json] [--max 2000]
  python3 yt_extract.py --file <saved.html> [--json]
"""
import sys, re, json, html, subprocess, argparse, os

UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")

CURL_ARGS = ["curl", "-sL", "--max-time", "40",
             "-H", "User-Agent: " + UA,
             "-H", "Accept-Language: en-US,en;q=0.9",
             "-H", "Cookie: CONSENT=YES+cb; SOCS=CAI"]


def fetch_html(url):
    p = subprocess.run(CURL_ARGS + [url], capture_output=True, text=True, timeout=60)
    return p.stdout if p.returncode == 0 else ""


def extract_json_blob(page, marker):
    """Pull a top-level JS object assigned after marker, e.g. var ytInitialData = {...};"""
    idx = page.find(marker)
    if idx == -1:
        return None
    start = page.find("{", idx)
    if start == -1:
        return None
    depth = 0
    in_str = False
    esc = False
    for i in range(start, len(page)):
        ch = page[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                blob = page[start:i + 1]
                try:
                    return json.loads(blob)
                except Exception:
                    return None
    return None


def find_key(obj, key):
    """Depth-first search for the first value at a given key."""
    if isinstance(obj, dict):
        if key in obj:
            return obj[key]
        for v in obj.values():
            r = find_key(v, key)
            if r is not None:
                return r
    elif isinstance(obj, list):
        for v in obj:
            r = find_key(v, key)
            if r is not None:
                return r
    return None


def fmt_ms(ms):
    try:
        ms = int(ms)
        return f"{ms // 60000}:{(ms // 1000) % 60:02d}"
    except Exception:
        return str(ms)


def extract(page):
    out = {}
    player = extract_json_blob(page, "ytInitialPlayerResponse")
    data = extract_json_blob(page, "ytInitialData")

    vd = (player or {}).get("videoDetails", {})
    mf = (player or {}).get("microformat", {}).get("playerMicroformatRenderer", {})

    out["videoId"] = vd.get("videoId") or mf.get("externalChannelId") or None
    out["title"] = html.unescape(vd.get("title", "")) or None
    out["channel"] = vd.get("author") or None

    desc = vd.get("shortDescription")
    if desc is None:
        raw = find_key(data, "attributedDescription") or {}
        desc = raw.get("content", "")
    out["description"] = html.unescape(desc) if desc else None

    out["views"] = vd.get("viewCount")
    out["publishDate"] = mf.get("publishDate")
    out["uploadDate"] = mf.get("uploadDate")
    out["lengthSeconds"] = vd.get("lengthSeconds")
    out["keywords"] = vd.get("keywords") or []

    # chapters from chapterRenderer
    chapters = []
    if data:
        def walk(o):
            if isinstance(o, dict):
                cr = o.get("chapterRenderer")
                if isinstance(cr, dict):
                    t = cr.get("title", {})
                    txt = t.get("simpleText") or "".join(
                        r.get("text", "") for r in t.get("runs", []))
                    chapters.append({"time": fmt_ms(cr.get("timeRangeStartMillis", 0)),
                                     "title": html.unescape(txt)})
                for v in o.values():
                    walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
        walk(data)
    out["chapters"] = chapters if chapters else None
    return out


def get_transcript(vid, langs=("en",)):
    """Fetch transcript via youtube-transcript-api (handles YouTube's gating)."""
    try:
        from youtube_transcript_api import YouTubeTranscriptApi
    except ImportError:
        return None, "youtube-transcript-api not installed (pip install youtube-transcript-api)"
    try:
        t = YouTubeTranscriptApi().fetch(vid, languages=list(langs))
        return " ".join(s.text for s in t.snippets), None
    except Exception as e:
        return None, f"{type(e).__name__}: {e}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url", nargs="?", help="YouTube video URL or ID")
    ap.add_argument("--file", help="parse a saved HTML file instead of fetching")
    ap.add_argument("--json", action="store_true", help="output JSON")
    ap.add_argument("--max", type=int, default=2000, help="max description chars (text mode)")
    ap.add_argument("--transcript", action="store_true", help="also fetch the video transcript")
    args = ap.parse_args()

    if args.file:
        page = open(args.file, encoding="utf-8", errors="replace").read()
    elif args.url:
        vid = args.url
        m = re.search(r"(?:v=|youtu\.be/|shorts/)([\w-]{11})", args.url)
        if m:
            vid = m.group(1)
        page = fetch_html(f"https://www.youtube.com/watch?v={vid}&hl=en")
    else:
        ap.error("need a url or --file")

    if not page or "ytInitialPlayerResponse" not in page and "ytInitialData" not in page:
        print(json.dumps({"ok": False, "error": "fetch failed or page lacked YouTube data"}))
        sys.exit(1)

    info = extract(page)
    info["ok"] = bool(info.get("title") or info.get("description"))

    if args.transcript and args.url:
        ttext, terr = get_transcript(vid)
        if ttext is not None:
            info["transcript"] = ttext
            info["transcript_segments"] = ttext.count(" ") + 1
        else:
            info["transcript"] = None
            info["transcript_error"] = terr

    if args.json:
        print(json.dumps(info, ensure_ascii=False, indent=2))
    else:
        print(f"Title:   {info.get('title')}")
        print(f"Channel: {info.get('channel')}")
        print(f"Views:   {info.get('views')}  Published: {info.get('publishDate')}")
        d = info.get("description") or ""
        print(f"Desc ({len(d)} chars):")
        print(d[:args.max])
        if info.get("chapters"):
            print("--- CHAPTERS ---")
            for c in info["chapters"]:
                print(f"{c['time']}  {c['title']}")
        if info.get("transcript"):
            print(f"--- TRANSCRIPT ({info.get('transcript_segments')} segments) ---")
            print(info["transcript"][:args.max])
        elif info.get("transcript_error"):
            print(f"Transcript unavailable: {info['transcript_error']}")


if __name__ == "__main__":
    main()
