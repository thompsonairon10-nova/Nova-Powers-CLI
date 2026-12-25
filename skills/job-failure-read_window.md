---
name: job-failure-read_window
description: "Reuse the automatic engine wake for this failure job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, failure]
    category: job
---

# job-failure-read_window

Created automatically when Nova Powers handled this job.

## Job
- Kinds: failure
- Engines: self_heal, evolve, learning, skill
- URLs: none
- Files: read_window

## Evidence
{
  "self_heal": {
    "ok": true,
    "engine": "self_heal",
    "awareness": true,
    "repaired": false,
    "stale": false,
    "broken": [],
    "inspected": 94,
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
    "noteId": "my309dn6-awareness-failure"
  }
}
