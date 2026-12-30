---
name: job-file-desktop-takeover-json
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-desktop-takeover-json

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Nova-Powers-CLI/open file /var/root/.nova-cli/desktop-takeover.json, /var/root/.nova-cli/desktop-takeover.json

## Evidence
{
  "clone": {
    "ok": false,
    "engine": "clone",
    "skipped": true,
    "error": "No file or website target was available to clone."
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "noteId": "my8v1qsg-coding-job-learning"
      }
    ]
  },
  "reverse": {
    "ok": true,
    "engine": "reverse",
    "doctor": {
      "ok": true,
      "action": "reverse_doctor",
      "hardware": {
        "cpuBrand": "unknown",
        "hasAVX2": false,
        "hasFMA": false,
        "totalMem": 17179869184,
        "freeMem": 157106176,
        "cpus": 8,
        "platform": "darwin"
      },
      "memoryPressure": {
        "pressure": false,
        "freeMem": 106651648,
        "availableMem": 5451010048,
        "totalMem": 17179869184,
        "freePct": "31.7",
        "thresholdBytes": 536870912,
        "thresholdPct": 8
      },
      "runtimeBudget": {
        "contextTokens": 24000,
        "effort": "medium",
        "outputTokens": 4000,
        "parallelReads": 2,
        "memoryPressure": false
      },
      "backends": [
        {
          "id": "rea",
          "label": "REA Static Diagnostic",
          "binary": null,
          "installed": false,
          "verified": false,
          "version": null,
          "status": "unavailable",
          "error": "Backend binary not found: rea",
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "die",
          "label": "Detect It Easy",
          "binary": "/Users/aironthompson/.local/bin/diec",
          "installed": true,
          "verified": true,
          "version": "4.0.0",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "floss",
          "label": "FLOSS",
          "binary": "/Users/aironthompson/.local/bin/floss",
          "installed": true,
          "verified": true,
          "version": "3.2.0",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "binwalk",
          "label": "Binwalk",
          "binary": "/Users/aironthompson/.local/bin/binwalk",
          "installed": true,
          "verified": true,
          "version": "2.3.3+cddfede",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux"
          ],
          "automation": null
        },
        {
          "id": "jadx",
          "label": "JADX",
          "binary": "/Users/aironthompson/.local/bin/jadx",
          "installed": true,
          "verified": false,
          "version": null,
          "status": "installed",
          "error": "JADX found but version could not be determined",
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "ghidra",
          "label": "Ghidra",
          "binary": "/Users/aironthompson/.local/bin/ghidra",
          "installed": true,
          "verified": true,
          "version": "11.0.3",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "rizin",
          "label": "Rizin",
          "binary": "/Users/aironthompson/.local/bin/rizin",
          "installed": true,
          "verified": true,
          "version": "0.7.4",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "cutter",
          "label": "Cutter",
          "binary": null,
          "installed": false,
          "verified": false,
          "version": null,
          "status": "unavailable",
          "error": "Backend binary not found: cutter",
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux",
            "win32"
          ],
          "automation": null
        },
        {
          "id": "lldb",
          "label": "LLDB",
          "binary": "/usr/bin/lldb",
          "installed": true,
          "verified": true,
          "version": "1700.0.9",
          "status": "verified",
          "error": null,
          "licenseRequired": false,
          "platformSupported": true,
          "free": true,
          "platforms": [
            "darwin",
            "linux"
          ],
          "automation": null
        },
        {
          "id": "gdb",
          "label": "GDB",
          "binary": null,
          "installed": false,
          "verified": false,
          "version": null,
          "status": "unavailable",
          "error": "Backend binary not found: gdb",
          "licenseRequired": false,
          "platformSupported": true,
          "fr
