# Browser voice

Open Nova Powers on localhost or HTTPS. Choose Mic for a single question or Voice mode for repeated questions and spoken replies. Keep the tab open. Click Nova's face or press Escape to cut off a spoken reply. Escape while quiet or End voice mode returns to typing. Ending voice leaves a submitted chat task running.

The browser requests microphone permission once per session, closes the permission stream, and then runs English speech recognition. Chrome sends audio to Google for transcription. Interim words stay in the caption. Only final text enters the existing chat, with the selected model and session. Draft text and attachments remain staged for typing. Speech synthesis uses the browser's English voice.

Run node nova-powers-ui/browser-voice.test.mjs for simulated recognition and playback. For device checks, try an empty turn, a question, interrupt during playback and then end during the next answer. Check site permission and macOS input permissions if blocked.
