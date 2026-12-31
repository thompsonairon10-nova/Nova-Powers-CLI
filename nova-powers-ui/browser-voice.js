// @ts-check
/** @typedef {{lang:string, interimResults:boolean, continuous:boolean, start:()=>void, abort:()=>void,
 * onresult:(event:{results:ArrayLike<{0:{transcript:string},isFinal:boolean}>})=>void,
 * onerror:(event:{error:string})=>void, onend:()=>void}} Recognition */
/** @typedef {new()=>Recognition} Constructor */
/** @param {string} id */
function element(id) {
	const node = document.getElementById(id);
	if (!node) throw Error(`Missing voice control ${id}`);
	return node;
}
const mic = element("voiceMic");
const hands = element("voiceMode");
const face = element("novaFace");
const dock = element("form");
const bar = element("voiceBar");
const line = element("voiceLine");
const caption = element("voiceCaption");
const problem = element("voiceProblem");
const api =
	/** @type {Window & {SpeechRecognition?:Constructor, webkitSpeechRecognition?:Constructor, novaVoiceChat:{busy:()=>boolean, send:(text:string)=>Promise<string>}}} */ (
		/** @type {unknown} */ (window)
	);
const RecognitionAPI = api.SpeechRecognition || api.webkitSpeechRecognition;
const synth = window.speechSynthesis;
let epoch = 0;
let mode = "";
let phase = "";
let timer = 0;
let emptyTurns = 0;
/** @type {Recognition|null} */
let active = null;
/** @type {SpeechSynthesisUtterance|null} */
let utterance = null;
/** @param {string} state @param {string} message */
function display(state, message) {
	phase = state;
	line.textContent = message;
	mic.textContent = mode === "once" ? "Cancel mic" : "Mic";
	mic.setAttribute("aria-pressed", String(mode === "once"));
	bar.hidden = mode !== "loop";
	dock.hidden = !bar.hidden;
	face.classList.toggle("talking", state === "speaking");
	if (mode === "once") caption.textContent = message;
}
function end() {
	epoch++;
	clearTimeout(timer);
	const old = active;
	active = null;
	mode = "";
	emptyTurns = 0;
	old?.abort();
	if (utterance) {
		utterance = null;
		synth.cancel();
	}
	caption.textContent = "";
	display("idle", "");
}
/** @param {string} code */
function errorMessage(code) {
	switch (code) {
		case "unsupported":
			return "Voice input needs Chrome, Edge or Safari. You can still type here.";
		case "insecure":
			return "Open Nova on localhost or HTTPS to use the microphone.";
		case "NotFoundError":
		case "DevicesNotFoundError":
			return "No microphone found. Connect one or choose an input in System Settings → Sound.";
		case "NotReadableError":
		case "TrackStartError":
		case "audio-capture":
			return "The microphone may be busy. Close OBS or Zoom, or choose a different microphone in the browser’s site settings.";
		case "network":
			return "Speech recognition needs internet access. Check your connection and try again. Chrome sends audio to Google for transcription.";
		case "NotAllowedError":
		case "SecurityError":
		case "not-allowed":
		case "service-not-allowed":
			return "Allow the microphone using the icon left of the address bar. If macOS blocked it, open System Settings → Privacy & Security → Microphone, turn on your browser and restart it.";
		case "language-not-supported":
			return "Enable English speech recognition in your browser or try another supported browser.";
		case "chat":
			return "Nova could not finish the reply. Check the chat and your connection before trying again.";
		case "speech":
			return "Nova could not play the reply. Check your audio output and enable speech playback in your browser.";
		case "busy":
			return "Let Nova finish the current reply, then start the microphone.";
		default:
			return "Voice input stopped. Check the microphone and try again, or type your question.";
	}
}
/** @param {string} code */
function fail(code) {
	end();
	problem.textContent = errorMessage(code);
}
/** @param {number} id */
function listen(id) {
	if (id !== epoch || !RecognitionAPI) return;
	let text = "";
	let quiet = false;
	let finalText = "";
	caption.textContent = "";
	display("listening", "Listening…");
	try {
		const rec = new RecognitionAPI();
		active = rec;
		rec.lang = "en-US";
		rec.continuous = false;
		rec.interimResults = true;
		rec.onresult = (e) => {
			if (active !== rec) return;
			text = Array.from(e.results, (r) => r[0].transcript.trim())
				.join(" ")
				.trim();
			caption.textContent = text;
			finalText = Array.from(e.results)
				.filter((r) => r.isFinal)
				.map((r) => r[0].transcript.trim())
				.join(" ")
				.trim();
		};
		rec.onerror = (e) => {
			if (active !== rec) return;
			if (e.error === "no-speech") {
				quiet = true;
				return;
			}
			fail(e.error);
		};
		rec.onend = () => {
			if (active !== rec) return;
			active = null;
			if (!finalText || quiet) {
				if (mode === "loop")
					timer = window.setTimeout(
						() => listen(id),
						Math.min(1500, 250 * ++emptyTurns),
					);
				else end();
				return;
			}
			emptyTurns = 0;
			void ask(id, finalText);
		};
		rec.start();
	} catch (e) {
		fail(e instanceof Error ? e.name : "unknown");
	}
}
/** @param {number} id @param {string} text */
async function ask(id, text) {
	const once = mode === "once";
	if (once) end();
	else display("waiting", "Nova is working…");
	let answer;
	try {
		answer = await api.novaVoiceChat.send(text);
	} catch {
		if (id === epoch || (once && epoch === id + 1)) fail("chat");
		return;
	}
	if (once || id !== epoch) return;
	if (!answer?.trim()) {
		fail("chat");
		return;
	}
	try {
		const voice = new SpeechSynthesisUtterance(answer);
		voice.lang = "en-US";
		utterance = voice;
		voice.onend = () => {
			if (utterance === voice) {
				utterance = null;
				listen(id);
			}
		};
		voice.onerror = () => {
			if (utterance === voice) fail("speech");
		};
		display("speaking", "Nova is speaking…");
		synth.speak(voice);
	} catch {
		fail("speech");
	}
}
/** @param {string} next */
async function start(next) {
	if (mode) {
		end();
		return;
	}
	problem.textContent = "";
	if (!RecognitionAPI) return fail("unsupported");
	if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia)
		return fail("insecure");
	if (next === "loop" && (!synth || !window.SpeechSynthesisUtterance))
		return fail("speech");
	if (api.novaVoiceChat.busy()) return fail("busy");
	const id = ++epoch;
	mode = next;
	display("permission", "Waiting for microphone access…");
	try {
		const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
		for (const track of stream.getTracks()) track.stop();
		if (epoch === id) listen(id);
	} catch (e) {
		if (epoch === id) fail(e instanceof Error ? e.name : "unknown");
	}
}
function interrupt() {
	if (phase !== "speaking") return;
	utterance = null;
	synth.cancel();
	const id = epoch;
	display("restart", "Listening again…");
	timer = window.setTimeout(() => listen(id), 180);
}
face.onclick = interrupt;
mic.onclick = () => start("once");
hands.onclick = () => start("loop");
element("ocLiveNav").onclick = hands.onclick;
element("voiceEnd").onclick = () => {
	end();
	hands.focus();
};
window.addEventListener(
	"keydown",
	(e) => {
		if (e.key !== "Escape" || !mode) return;
		e.preventDefault();
		e.stopImmediatePropagation();
		if (e.repeat) return;
		if (phase === "speaking") interrupt();
		else end();
	},
	true,
);
window.addEventListener("pagehide", end);
dock.addEventListener(
	"submit",
	() => {
		if (mode === "once") end();
	},
	true,
);
for (const id of ["new", "ocNewChat"])
	element(id).addEventListener("click", end);
