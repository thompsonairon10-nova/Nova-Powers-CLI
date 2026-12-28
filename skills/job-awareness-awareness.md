---
name: job-awareness-awareness
description: "Reuse the automatic engine wake for this awareness job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, awareness]
    category: job
---

# job-awareness-awareness

Created automatically when Nova Powers handled this job.

## Job
- Kinds: awareness
- Engines: self_heal, evolve, learning, skill
- URLs: none
- Files: none

## Evidence
{
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "noteId": "my5dwsmo-coding-job-learning"
      }
    ]
  },
  "self_heal": {
    "ok": true,
    "engine": "self_heal",
    "awareness": true,
    "repaired": false,
    "stale": false,
    "broken": [],
    "inspected": 110,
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
  }
}
