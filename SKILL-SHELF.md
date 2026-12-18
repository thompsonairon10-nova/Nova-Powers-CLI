# Powers Skills & Memory Shelf

Powers keeps runtime memory under `~/.nova-cli` and uses its existing memory,
experience, and learning-sync modules for recall. Reusable Markdown skills are
the shareable layer: the CLI can use them offline, and Combine keeps a local
copy for the integrated app.

## Commands

- `/skill-shelf list` — compare the local skill folders.
- `/skill-shelf show <name>` — inspect a skill.
- `/skill-shelf history [name]` — inspect local sync/publish history.
- `/skill-shelf init` — record a baseline; differences are marked for review.
- `/skill-shelf sync` — copy one-sided edits only when the other side is
  unchanged from baseline. Divergent edits remain untouched.
- `/skill-shelf publish <name>` — copy the CLI skill to Combine.
- `/skill-shelf pull <name>` — copy the Combine skill to the CLI.
- Add `--force` only after reviewing and choosing the source copy.

Baseline and history live in `~/.nova-cli/skill-shelf-state.json`. The shelf
does not commit or push. It syncs only Markdown skill files; credentials, chat
transcripts, runtime memory, app code, provider settings, and pairing state
stay out of the shared shelf. Each application keeps its own wiring.
