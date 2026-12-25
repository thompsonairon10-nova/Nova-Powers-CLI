---
name: job-coding-coding
description: "Reuse the automatic engine wake for this coding job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, coding]
    category: job
---

# job-coding-coding

Created automatically when Nova Powers handled this job.

## Job
- Kinds: coding
- Engines: clone, adversarial_swarm, grandmaster, learning, recursive_self_evolution, self_heal, evolve, skill
- URLs: none
- Files: none

## Evidence
{
  "clone": {
    "ok": true,
    "engine": "clone",
    "skipped": true,
    "error": "No file or website target was available to clone."
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "noteId": "my3fj52k-coding-job-learning"
      }
    ]
  },
  "adversarial_swarm": {
    "ok": true,
    "engine": "adversarial_swarm",
    "verdict": "APPROVED",
    "plan": "Builder-1: Solution slice for \"PC task via Nova Powers link: Read-only check, do not change any setting: report whether USB debugging (adb_enabled) and Wireless debugging (adb_wifi_enabled) are on, whether Nova holds WRITE_SECURE_SETTINGS, getprop service.adb.tcp.port, and whether anything is listening on 5555. Do not toggle debugging, pairing, Tailscale, or NovaLink.\"\n\nBuilder-2: Solution slice for \"PC task via Nova Powers link: Read-only check, do not change any setting: report whether USB deb"
  },
  "grandmaster": {
    "ok": true,
    "engine": "grandmaster",
    "diagnosis": {
      "ok": true,
      "rca": "• General runtime exception: Check stack trace and environment parameters."
    },
    "skippedEdit": true
  },
  "recursive_self_evolution": {
    "ok": true,
    "engine": "recursive_self_evolution",
    "issues": []
  },
  "self_heal": {
    "ok": true,
    "engine": "self_heal",
    "awareness": true,
    "repaired": false,
    "stale": false,
    "broken": [],
    "inspected": 96,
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
