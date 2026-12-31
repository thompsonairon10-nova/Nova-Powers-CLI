import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const code = readFileSync(
	new URL("./browser-voice.js", import.meta.url),
	"utf8",
);
const nodes = {};
const events = {};
const spoken = [];
const sent = [];
let rec;
let stops = 0;
let abort = 0;
let cancel = 0;
class Recognition {
	start() {
		assert.ok(stops);
		rec = this;
	}
	abort() {
		abort++;
	}
}
const env = {
	Error,
	document: {
		getElementById(id) {
			nodes[id] ??= {
				classList: { toggle() {} },
				focus() {},
				setAttribute() {},
				addEventListener() {},
			};
			return nodes[id];
		},
	},
	SpeechSynthesisUtterance: class {
		constructor(text) {
			this.text = text;
		}
	},
	speechSynthesis: {
		speak(x) {
			spoken.push(x);
		},
		cancel() {
			cancel++;
		},
	},
	webkitSpeechRecognition: Recognition,
	isSecureContext: true,
	addEventListener(name, fn) {
		events[name] = fn;
	},
	setTimeout,
	clearTimeout,
	novaVoiceChat: {
		busy: () => false,
		send: async (text) => {
			sent.push(text);
			return "Reply";
		},
	},
	navigator: {
		mediaDevices: {
			getUserMedia: async () => ({
				getTracks: () => [{ stop: () => stops++ }],
			}),
		},
	},
};
env.window = env;
vm.runInNewContext(code, env);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pressEscape = () =>
	events.keydown({
		key: "Escape",
		preventDefault() {},
		stopImmediatePropagation() {},
	});
function result(transcript, isFinal) {
	rec.onresult({ results: [{ 0: { transcript }, isFinal }] });
}
await nodes.voiceMic.onclick();
assert.equal(rec.lang, "en-US");
assert.equal(rec.interimResults, true);
result("hel", false);
assert.equal(nodes.voiceCaption.textContent, "hel");
assert.equal(sent.length, 0);
result("hello", true);
rec.onend();
await wait(1);
assert.deepEqual(sent, ["hello"]);
assert.equal(spoken.length, 0);
await nodes.voiceMode.onclick();
assert.ok(nodes.form.hidden);
const first = rec;
rec.onerror({ error: "no-speech" });
rec.onend();
await wait(300);
assert.notEqual(rec, first);
assert.equal(stops, 2);
for (const interrupt of [
	() => spoken.at(-1).onend(),
	() => nodes.novaFace.onclick(),
	pressEscape,
]) {
	const prior = rec;
	result("question", true);
	rec.onend();
	await wait(1);
	assert.equal(spoken.at(-1).text, "Reply");
	interrupt();
	await wait(220);
	assert.notEqual(rec, prior);
}
assert.equal(cancel, 2);
pressEscape();
assert.equal(abort, 1);
assert.ok(nodes.voiceBar.hidden);
await nodes.voiceMode.onclick();
result("last", true);
rec.onend();
nodes.voiceEnd.onclick();
await wait(5);
assert.equal(spoken.length, 3);
for (const [error, fix] of [
	["network", "Google"],
	["audio-capture", "Zoom"],
	["not-allowed", "macOS"],
]) {
	await nodes.voiceMic.onclick();
	rec.onerror({ error });
	assert.ok(nodes.voiceProblem.textContent.includes(fix));
}
console.log("Browser voice event checks passed");
