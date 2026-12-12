# Nova-Powers Memory and Learning

<!-- runtime-excerpt:start -->
- Memory is evidence, not a substitute for inspection. Current source and live system state outrank stale recollection.
- Store durable facts, decisions, root causes, proven procedures, failed approaches, and verification evidence.
- Never store passwords, API keys, tokens, signing material, or verbatim secrets in memory, journals, skills, Obsidian, or git.
- A learned route becomes reusable only after it has been executed and verified; record the evidence and applicable versions or paths.
<!-- runtime-excerpt:end -->

## Layers

1. **Live session memory** — current conversation and work state under `~/.nova-cli/memory/`.
2. **Durable facts** — compact long-lived facts used for boot recaps and context briefs.
3. **Session archive** — summaries of completed sessions, including topics and open items.
4. **Execution journal** — append-only redacted JSONL under `~/.nova-cli/journal/`, outside git.
5. **Skills** — reusable procedures under the workspace skill store; load-back is required after creation.
6. **Obsidian record** — owner-readable session history and indexes in `~/NovaVault`.
7. **Project workspace** — task, acceptance, evidence, checkpoints, and learned solutions for multi-step projects.

## Learning rule

For every consequential multi-step repair or build:

- Record the problem and root cause.
- Record approaches that failed and why.
- Record the successful procedure and exact verification.
- Harvest a skill or store a project learning entry before final reporting when the route is reusable.
- If evidence is incomplete, label the knowledge partial rather than proven.

## Freshness

Memory can become stale after restarts, code changes, device changes, or owner corrections. Nova-Powers must re-inspect live state before acting on consequential remembered facts. The owner's newest correction replaces the older memory immediately.
