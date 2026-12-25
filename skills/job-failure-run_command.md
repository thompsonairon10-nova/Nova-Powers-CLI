---
name: job-failure-run_command
description: "Reuse the automatic engine wake for this failure job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, failure]
    category: job
---

# job-failure-run_command

Created automatically when Nova Powers handled this job.

## Job
- Kinds: failure
- Engines: self_heal, evolve, learning, skill
- URLs: none
- Files: run_command

## Evidence
{
  "self_heal": {
    "ok": true,
    "engine": "self_heal",
    "awareness": true,
    "repaired": false,
    "stale": true,
    "broken": [],
    "inspected": 95,
    "note": "Awareness only. Repair, rollback, and rebuild still require approval."
  },
  "evolve": {
    "ok": true,
    "engine": "evolve",
    "awareness": true,
    "evolved": false,
    "issues": [],
    "tools": [
      {
        "name": "yt_transcript",
        "calls": 0,
        "passes": 0,
        "disabled": false
      }
    ],
    "note": "Awareness only. Creating or registering an evolved tool still requires approval."
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "noteId": "my365zc8-awareness-failure"
  }
}
