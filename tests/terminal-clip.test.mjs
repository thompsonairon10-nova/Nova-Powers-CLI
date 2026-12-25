import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import {
  classifyTerminalClip, saveTerminalClip, clipCard, clipPrompt, clipAnswer,
  handleClipCommand, readClip, PARAGRAPH_CHARS, looksLikePath, looksLikeSlashCommand,
} from '../nova-terminal-clip.mjs';

function scratch() {
  return mkdtempSync(join(tmpdir(), 'nova-clip-'));
}

test('short chat lines stay ordinary text', () => {
  assert.equal(classifyTerminalClip('pull up the terminal'), null);
  assert.equal(classifyTerminalClip('/clip list'), null);
  assert.equal(looksLikePath('/clip list'), false);
  assert.equal(looksLikeSlashCommand('/clip list'), true);
});

test('terminal drag escapes and lowercase paths become clips not slash commands', () => {
  const root = scratch();
  const zip = join(root, 'drag me.zip');
  writeFileSync(join(root, 'inside.txt'), 'drag-body');
  execFileSync('zip', ['-q', zip, 'inside.txt'], { cwd: root });
  const escaped = `${zip.replace(/ /g, '\\ ')}\\`;
  assert.equal(looksLikePath(escaped), true);
  const draft = classifyTerminalClip(escaped, { cwd: root });
  assert.equal(draft.kind, 'zip');
  const lowerDraft = classifyTerminalClip(zip.replace(/^\/Users/, '/users'), { cwd: root });
  assert.equal(lowerDraft.kind, 'zip');
  rmSync(root, { recursive: true, force: true });
});

test('a folder path becomes a folder clip after Powers clones every file', () => {
  const root = scratch();
  const folder = join(root, 'sample-folder');
  mkdirSync(folder);
  writeFileSync(join(folder, 'notes.txt'), 'hello');
  writeFileSync(join(folder, '.env'), 'SECRET=1');
  const draft = classifyTerminalClip(folder, { cwd: root });
  assert.equal(draft.kind, 'folder');
  assert.equal(draft.name, 'sample-folder');
  assert.ok(draft.names.includes('notes.txt'));
  assert.equal(draft.names.includes('.env'), false);
  const clip = saveTerminalClip(draft, root);
  assert.match(clipCard(clip), /📎 Clip · folder/);
  assert.equal(clipCard(clip).includes('\n'), false);
  assert.equal(clip.cloneOk, true);
  assert.equal(existsSync(join(clip.clonePath, 'sample-folder', 'notes.txt')), true);
  assert.match(clipPrompt(clip, folder), /Powers clone/);
  assert.match(clipPrompt(clip, folder), /Powers clone/);
  rmSync(root, { recursive: true, force: true });
});

test('a zip path becomes a zip clip with entry names', () => {
  const root = scratch();
  const zip = join(root, 'sample.zip');
  writeFileSync(join(root, 'inside.txt'), 'zip-body');
  execFileSync('zip', ['-q', zip, 'inside.txt'], { cwd: root });
  const draft = classifyTerminalClip(zip.replace(/ /g, '\\ '), { cwd: root });
  assert.equal(draft.kind, 'zip');
  assert.ok(draft.names.some(name => name.endsWith('inside.txt')));
  const clip = saveTerminalClip(draft, root);
  assert.match(clipCard(clip), /📎 Clip · zip/);
  assert.equal(readClip(clip.id, root).kind, 'zip');
  assert.equal(clip.cloneOk, true);
  assert.equal(existsSync(join(clip.clonePath, 'extracted', 'inside.txt')), true);
  assert.ok(clip.clonedFiles >= 2);
  rmSync(root, { recursive: true, force: true });
});

test('a large paragraph becomes a clip and Powers still receives the text', () => {
  const root = scratch();
  const paragraph = `${'This is a long owner paragraph for the terminal chat. '.repeat(12)}`;
  assert.ok(paragraph.length >= PARAGRAPH_CHARS);
  const draft = classifyTerminalClip(paragraph);
  assert.equal(draft.kind, 'paragraph');
  const clip = saveTerminalClip(draft, root);
  assert.match(clipCard(clip), /📎 Clip · paragraph/);
  assert.equal(clipCard(clip).includes('\n'), false);
  assert.doesNotMatch(clipCard(clip), /long owner paragraph/);
  assert.match(clipPrompt(clip, paragraph), /long owner paragraph/);
  const opened = handleClipCommand(`open ${clip.id}`, root);
  assert.match(opened, /long owner paragraph/);
  rmSync(root, { recursive: true, force: true });
});

test('a large Powers reply is shown as a clip', () => {
  const root = scratch();
  const reply = Array.from({ length: 12 }, (_, i) => `Reply line ${i + 1} with enough words to count.`).join('\n');
  const shown = clipAnswer(reply, root);
  assert.equal(shown.clipped, true);
  assert.match(shown.text, /📎 Clip · paragraph/);
  assert.equal(shown.text.includes('\n'), false);
  assert.doesNotMatch(shown.text, /Reply line 1/);
  assert.doesNotMatch(shown.text, /Reply line 12/);
  const short = clipAnswer('Short reply stays open.', root);
  assert.equal(short.clipped, false);
  assert.equal(short.text, 'Short reply stays open.');
  rmSync(root, { recursive: true, force: true });
});
