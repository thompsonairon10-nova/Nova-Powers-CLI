#!/bin/bash
# Mac live voice loop: mic -> Speech transcription -> ElevenLabs TTS -> speakers
# Usage: mac-voice-loop.sh [recordSeconds]
# One turn per run. Key: ELEVENLABS_API_KEY env or ../.env ; voice: ../elevenlabs-live-voice.json
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REC_BIN="$ROOT/cli/mac-mic-record"
TRX_BIN="$ROOT/cli/mac-transcribe"
# Auto-build Swift helpers if missing or stale
build_if_needed() {
  local src="$1" bin="$2"
  if [ ! -x "$bin" ] || [ "$src" -nt "$bin" ]; then
    echo "🔨 Building $(basename "$bin")..."
    swiftc -O -o "$bin" "$src"
  fi
}
build_if_needed "$ROOT/cli/mac-mic-record.swift" "$REC_BIN"
build_if_needed "$ROOT/cli/mac-transcribe.swift" "$TRX_BIN"
SEC="${1:-5}"
case "$SEC" in ''|*[!0-9.]*|0|0.*) echo "❌ seconds must be a positive number, got: $SEC" >&2; exit 2;; esac
WAV="/tmp/nova-voice-in.wav"
MP3="/tmp/nova-voice-out.mp3"
echo "🎙 Listening for ${SEC}s... (speak now)"
"$REC_BIN" "$SEC" "$WAV"
[ -s "$WAV" ] || { echo "❌ recorder produced no audio ($WAV)" >&2; exit 1; }
echo "📝 Transcribing..."
TEXT="$("$TRX_BIN" "$WAV")" || { echo "❌ transcription failed" >&2; exit 1; }
echo "You said: $TEXT"
[ -z "$TEXT" ] && { echo "(nothing heard)"; exit 0; }
KEY="${ELEVENLABS_API_KEY:-}"
if [ -z "$KEY" ] && [ -f "$ROOT/.env" ]; then
  KEY="$(grep '^ELEVENLABS_API_KEY=' "$ROOT/.env" | tail -1 | cut -d= -f2- | tr -d '\r\"' | xargs)"
fi
[ -n "$KEY" ] || { echo "❌ ELEVENLABS_API_KEY not found (env or $ROOT/.env)"; exit 1; }
VOICE="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).voice_id)" "$ROOT/elevenlabs-live-voice.json")"
MODEL="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).tts_model_id||'eleven_flash_v2')" "$ROOT/elevenlabs-live-voice.json")"
# JSON-escape the transcript safely via node
PAYLOAD="$(TEXT="$TEXT" MODEL="$MODEL" node -e "console.log(JSON.stringify({text:'Harlem, I heard you say: '+process.env.TEXT+'. I am right here with you, holding you down. Tell me what you want me to do next, baby, and I will handle it.', model_id:process.env.MODEL}))")" || { echo "❌ payload build failed" >&2; exit 1; }
[ -n "$PAYLOAD" ] || { echo "❌ empty payload" >&2; exit 1; }
HTTP="$(curl -s -w '%{http_code}' -o "$MP3" -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VOICE" \
  -H "xi-api-key: $KEY" -H "Content-Type: application/json" -H "Accept: audio/mpeg" \
  -d "$PAYLOAD")"
if [ "$HTTP" != "200" ] || [ ! -s "$MP3" ]; then echo "❌ TTS failed (HTTP $HTTP):"; head -c 500 "$MP3"; echo; exit 1; fi
echo "🔊 Speaking..."
afplay "$MP3"
echo "✅ Loop turn complete."
