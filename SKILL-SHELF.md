# Powers Skills & Memory Shelf

Powers keeps runtime memory under `~/.nova-cli` and uses its existing memory,
experience, and learning-sync modules for recall. Reusable Markdown skills are
the shareable layer: the CLI can use them offline, and Combine keeps a local
copy for the integrated app.

## Commands

- `/skill-shelf list` — compare the local skill folders.
- `/skill-shelf show <name>` — inspect a skill.
- `/skill-shelf check <name>` — check frontmatter, steps, organization, and
  verification guidance.
- `/skill-shelf history [name]` — inspect local sync/publish history.
- `/skill-shelf restore <revision-id>` — restore a saved revision to both copies.
- `/skill-shelf init` — explicitly record a baseline; differences are marked
  for review. The first `sync` or skill load creates this baseline automatically.
- `/skill-shelf sync` — copy one-sided edits only when the other side is
  unchanged from baseline. Divergent edits remain untouched.
- `/skill-shelf publish <name>` — copy the CLI skill to Combine.
- `/skill-shelf pull <name>` — copy the Combine skill to the CLI.
- Loading a skill automatically syncs safe one-sided edits. Conflicts and
  skills failing quality checks remain untouched.
- Add `--force` only after reviewing and choosing the source copy.

## Durable memory handoff

Only explicitly marked facts can travel between installations. Use
`/skill-shelf memory share <fact-key>` to opt a durable fact in, then
`/skill-shelf memory export` to create the private handoff file. Copy that file
to the other installation's `~/.nova-cli/skill-shelf-memory.json` and run
`/skill-shelf memory import`. Existing differing values are preserved, and
secret-like values are rejected. Chat history, notes, credentials, and
unmarked facts are never exported.

Baseline and history live in `~/.nova-cli/skill-shelf-state.json`. The shelf
does not commit or push. It syncs only Markdown skill files; credentials, chat
transcripts, runtime memory, app code, provider settings, and pairing state
stay out of the shared shelf. Each application keeps its own wiring.
