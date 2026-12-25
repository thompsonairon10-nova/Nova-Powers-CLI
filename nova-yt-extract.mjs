// yt_extract — permanent YouTube description/chapter extractor (port of proven /tmp/yt_desc.py logic)
// Usage: ytExtract({ url }) or ({ videoId: '11-char-ID' }); ytExtractMany({ videoIds: [...] })
import https from 'https';

function fetchPage(url, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    }, (res) => {
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.setTimeout(timeoutMs, () => { req.destroy(new Error('timeout')); });
  });
}

function unescapeYt(s) {
  return s.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\').replace(/\\u0026/g, '&');
}

export async function ytExtract(request = {}) {
  let url = request.url || '';
  if (!url && request.videoId) url = 'https://www.youtube.com/watch?v=' + request.videoId;
  url = String(url || '').trim();
  const m = url.match(/[?&]v=([\w-]{11})/) || url.match(/youtu\.be\/([\w-]{11})/);
  const videoId = m ? m[1] : (request.videoId || '');
  if (!/^https?:\/\/(www\.)?youtube\.com\//.test(url) || !videoId) {
    return { ok: false, error: 'Provide a youtube.com watch URL or an 11-char videoId.' };
  }
  const html = await fetchPage(url);
  const out = { ok: true, videoId, url };

  const titleM = html.match(/<title>(.*?)<\/title>/);
  if (titleM) out.title = unescapeYt(titleM[1]).replace(/ - YouTube$/, '').trim();

  const d = html.match(/"shortDescription":"(.*?)","(?:isCrawlable|availableCountries)/s);
  if (d) {
    out.description = unescapeYt(d[1]);
    out.descriptionPreview = out.description.slice(0, 1500);
  } else {
    out.description = '';
  }

  const chapters = [];
  const cre = /"chapterRenderer":\{"title":\{"simpleText":"(.*?)"\},"timeRangeStartMillis":(?:"(\d+)"|(\d+))/g;
  let cm;
  while ((cm = cre.exec(html)) !== null) {
    const ms = parseInt(cm[2] || cm[3], 10);
    chapters.push({ start: Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0'), title: unescapeYt(cm[1]) });
  }
  out.chapters = chapters;

  out.verified = { fetched: html.length > 100000, hasDescription: out.description.length > 0, chapterCount: chapters.length };
  out.ok = out.verified.fetched && (out.description.length > 0 || chapters.length > 0 || !!out.title);
  if (!out.ok) out.error = 'Fetched page but extracted nothing — page shape may have changed.';
  return out;
}

export async function ytExtractMany(request = {}) {
  const ids = request.videoIds || [];
  const results = [];
  for (const id of ids) {
    results.push(await ytExtract({ videoId: id }));
    await new Promise((r) => setTimeout(r, 1000));
  }
  return { ok: results.every((r) => r.ok), count: results.length, results };
}

export default ytExtract;
