---
name: job-tool-evolve_tool
description: "Reuse the automatic engine wake for this tool job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, tool]
    category: job
---

# job-tool-evolve_tool

Created automatically when Nova Powers handled this job.

## Job
- Kinds: tool
- Engines: self_heal, evolve, learning, skill
- URLs: none
- Files: evolve_tool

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
    "tools": [],
    "note": "Awareness only. Creating or registering an evolved tool still requires approval."
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "noteId": "my31o2l4-awareness-tool"
  }
}
