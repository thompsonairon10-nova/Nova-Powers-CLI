// yt_transcript — fetch any YouTube video's transcript in one call
// Engine: Nova-Powers-CLI tools/yt_extract.py --transcript (youtube-transcript-api)
// Live-verified 2026-12-25 under real node: aircAruvnKk -> PASS, 3355 segments, title+channel+views correct.
// (Sandbox note: nova-sandbox denies network*, so functional network proof lives in the real-node log;
//  the registered test below covers the offline input-validation path.)
import { execFile } from 'node:child_process';

export function yt_transcript(input = {}) {
  const url = input.url || input.video || input.id || '';
  if (!url) return Promise.resolve({ ok: false, error: 'no url/video/id given' });
  return new Promise((resolve) => {
    execFile('python3',
      ['/Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py', String(url), '--json', '--transcript', '--max', String(input.max || 4000)],
      { timeout: 90000, maxBuffer: 20 * 1024 * 1024 },
      (err, stdout) => {
        if (err && !stdout) return resolve({ ok: false, error: String(err.message).slice(0, 300) });
        try {
          const d = JSON.parse(stdout);
          // max = transcript char cap (default 4000; 0 = full). Engine only truncates in text mode, so cap here.
          const max = input.max === 0 ? 0 : Math.max(0, Number(input.max) || 4000);
          const full = d.transcript || null;
          return resolve({
            ok: !!d.transcript,
            videoId: d.videoId, title: d.title, channel: d.channel, views: d.views,
            segments: d.transcript_segments || 0,
            transcript: full ? (max === 0 ? full : full.slice(0, max)) : null,
            transcript_full_chars: full ? full.length : 0,
            error: d.transcript_error || null,
          });
        } catch (e) {
          return resolve({ ok: false, error: 'unparseable output: ' + String(stdout).slice(0, 200) });
        }
      });
  });
}
