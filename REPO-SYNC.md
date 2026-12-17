# Nova and Powers source sync

`~/Nova-Powers-CLI` is the standalone Powers CLI used by the Mac session.
`~/combine/apps/powers-pc` is the integration copy and contains additional
integration-specific files and changes. The shared sync map covers the agreed
CLI modules, helper modules, tests, and terminal-sync source; generated docs,
runtime data, vault state, and integration-only files are excluded.

Run the shared sync tool from the Combine checkout:

```sh
node ~/combine/tools/repo-sync.mjs --sync
```

The first setup is `node ~/combine/tools/repo-sync.mjs --init`. It records a
private baseline without copying files. One-sided edits to matching files sync
across; simultaneous conflicting edits and files that already differ are left
for review. Resolve a reviewed file explicitly with `--resolve PATH --from
powers` or `--from combine`. The sync tool does not commit or push. GitHub uses
the configured SSH remote, so a browser login is not needed while the key is
authorized.
