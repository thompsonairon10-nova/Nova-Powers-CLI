#!/usr/bin/env python3
"""Probe: fetch watch page, extract caption tracks, download one transcript."""
import json, re, subprocess, sys

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

def fetch(url):
    return subprocess.run(['curl','-s','-m','40','-A',UA,'-b','CONSENT=YES+cb; SOCS=CAI',url],capture_output=True,text=True).stdout

html = fetch('https://www.youtube.com/watch?v=' + (sys.argv[1] if len(sys.argv)>1 else 'aircAruvnKk'))
m = re.search(r'ytInitialPlayerResponse\s*=\s*(\{.+?\});', html)
if not m:
    print('NO_PLAYER_RESPONSE', len(html)); sys.exit(1)
d = json.loads(m.group(1))
tracks = d.get('captions',{}).get('playerCaptionsTracklistRenderer',{}).get('captionTracks',[])
print('TRACKS:', len(tracks))
en = [t for t in tracks if t.get('languageCode','').startswith('en')]
if not en:
    print('NO_EN_TRACKS'); sys.exit(1)
# prefer official over asr
track = sorted(en, key=lambda t: t.get('kind')=='asr')[0]
print('TRACK:', track.get('languageCode'), track.get('kind',''))

base = track['baseUrl']
for suffix in ('&fmt=json3', '&fmt=vtt', ''):
    out = subprocess.run(['curl','-s','-m','30','-A',UA, base+suffix], capture_output=True, text=True)
    body = out.stdout
    print('SUFFIX:', repr(suffix), 'BYTES:', len(body), 'HEAD:', body[:80].replace('\n',' '))
    if body.startswith('{'):
        try:
            j = json.loads(body)
            ev = j.get('events',[])
            segs = [(''.join(s.get('utf8','') for s in e.get('segs',[]))).strip() for e in ev if e.get('segs')]
            text = ' '.join(s for s in segs if s)
            print('JSON3 OK — SEGMENTS:', len(segs), 'CHARS:', len(text))
            print('OPENING:', text[:300])
            break
        except Exception as e:
            print('json parse fail:', e)
