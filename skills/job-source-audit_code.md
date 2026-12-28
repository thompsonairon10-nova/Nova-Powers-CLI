---
name: job-source-audit_code
description: "Reuse the automatic engine wake for this source job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, source]
    category: job
---

# job-source-audit_code

Created automatically when Nova Powers handled this job.

## Job
- Kinds: source
- Engines: self_heal, evolve, learning, skill
- URLs: none
- Files: audit_code

## Evidence
{
  "self_heal": {
    "ok": true,
    "engine": "self_heal",
    "awareness": true,
    "repaired": false,
    "stale": false,
    "broken": [],
    "inspected": 108,
    "note": "Awareness only. Repair, rollback, and rebuild still require approval."
  },
  "evolve": {
    "ok": true,
    "engine": "evolve",
    "awareness": true,
    "evolved": false,
    "issues": [],
    "tools": [],
    "note": "Awareness only. Creating or registering an evolved tool still requires approval."
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "noteId": "my6vrabl-awareness-source"
  }
}
