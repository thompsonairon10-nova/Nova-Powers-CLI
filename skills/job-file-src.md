---
name: job-file-src
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-src

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Documents/Codex/2026-12-26/g/work/fluid/nova-desktop/src

## Evidence
{
  "clone": {
    "ok": true,
    "engine": "clone",
    "results": [
      {
        "ok": true,
        "engine": "cloning",
        "what": "dir",
        "dir": "/Users/aironthompson/.nova-cli/clones/src-my6zi78k",
        "output": "Copied /Users/aironthompson/Documents/Codex/2026-12-26/g/work/fluid/nova-desktop/src → /Users/aironthompson/.nova-cli/clones/src-my6zi78k"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "noteId": "my6zi790-coding-job-learning"
      }
    ]
  },
  "reverse": {
    "ok": true,
    "engine": "reverse",
    "results": [
      {
        "operation": "identify",
        "results": [
          {
            "target": "/Users/aironthompson/Documents/Codex/2026-12-26/g/work/fluid/nova-desktop/src",
            "taskId": "rev-identify-my6zig3t",
            "evidence": {
              "taskId": "rev-identify-my6zig3t",
              "operation": "identify",
              "backend": "die",
              "backendVersion": null,
              "inputFingerprint": "caf35822dd0a52917eaa5e9102d8face75f84ceaf992066871b6018396aea7b4",
              "state": "FAIL",
              "exitCode": 1,
              "durationMs": 1,
              "findings": null,
              "evidenceRefs": [],
              "confidence": 0,
              "limitations": [],
              "resourceUsage": null,
              "errors": [
                "EISDIR: illegal operation on a directory, read"
              ],
              "blockers": [
                "EISDIR: illegal operation on a directory, read"
              ],
              "recommendedNextAction": null,
              "createdAt": "2026-12-28T07:57:33.833Z",
              "updatedAt": "2026-12-28T07:57:33.834Z"
            }
          }
        ],
        "summary": {
          "total": 1,
          "passed": 0,
          "failed": 1,
          "blocked": 0,
          "unsupported": 0,
          "cancelled": 0
        }
      }
    ]
  },
  "cli_anything": {
    "ok": true,
    "engine": "cli_anything",
    "inventory": [
      "mermaid",
      "live2d",
      "intelwatch"
    ],
    "root": "/Users/aironthompson/nova/clihub"
  },
  "mika": {
    "ok": true,
    "engine": "mika",
    "status": {
      "ok": true,
      "subsystem": "nova-ui-harness",
      "method": "ui-harness",
      "license": "Apache-2.0",
      "attribution": "third_party/mika/NOTICE",
      "capabilities": {
        "backgroundVirtualDisplays": true,
        "backgroundApplicationInteraction": true,
        "semanticScreenPerception": true,
        "nativeUiActionExecution": true,
        "screenStateVerification": true,
        "liveExecutionPreview": true,
        "humanTakeoverAndHandback": true,
        "uiExecutionReplay": true,
        "taskCheckpointAndResume": true,
        "deviceCompatibilityChecks": true,
        "uiFailureRecovery": true,
        "applicationSpecificLearnedSkills": true
      },
      "reused": {
        "adbPath": true,
        "uiautomatorDump": true,
        "inputTapSwipeText": true,
        "screencap": true,
        "showWorkLive": "untouched"
      },
      "notImported": [
        "Mika pairing",
        "BuiltinShellManager",
        "HelperProcess daemon",
        "Mika agent runtime",
        "action cards",
        "VPN"
      ],
      "control": {
        "state": "automatic",
        "version": 0,
        "reason": null
      },
      "display": null,
      "devices": [
        {
          "serial": "<authorized-phone-tailnet-ip>:5555",
          "state": "device",
          "detail": "<authorized-phone-tailnet-ip>:5555        device product:a16xsq model:SM_A166U device:a16x transport_id:1"
        }
      ],
      "deviceError": null,
      "helpers": {
        "displaySource": true,
        "inspectSource": true
      }
    },
    "compat": {
      "ok": true,
      "sdk": 37,
      "profile": {
        "family": "Samsung",
        "skin": "One UI",
        "skinVersion": "9.0",
        "skinMajor": 9
      },
      "canVirtualDisplay": true,
      "canOwnFocus": true,
      "canInspectAllDisplays": true,
      "canInputOnDisplay": true,
      "restrictions": [
        "A targetSdk 28 application cannot create a public virtual display for other packages; the harness uses authorized ADB shell."
      ],
      "flagsTrusted": 97737,
      "flagsUntrusted": 8649
    }
  }
}
