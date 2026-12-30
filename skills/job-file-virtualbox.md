---
name: job-file-virtualbox
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-virtualbox

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Library/VirtualBox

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
        "dir": "/Users/aironthompson/.nova-cli/clones/VirtualBox-my8vmfft",
        "output": "Copied /Users/aironthompson/Library/VirtualBox → /Users/aironthompson/.nova-cli/clones/VirtualBox-my8vmfft"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "noteId": "my8vmfgx-coding-job-learning"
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
            "target": "/Users/aironthompson/Library/VirtualBox",
            "taskId": "rev-identify-my8vmmiv",
            "evidence": {
              "taskId": "rev-identify-my8vmmiv",
              "operation": "identify",
              "backend": "die",
              "backendVersion": null,
              "inputFingerprint": "ed8c4cf32c0c6a53a80f2a244494451c0abeb73dacdb623fad275751e6001099",
              "state": "FAIL",
              "exitCode": 1,
              "durationMs": 0,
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
              "createdAt": "2026-12-29T15:44:22.663Z",
              "updatedAt": "2026-12-29T15:44:22.664Z"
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
          "serial": "100.80.5.3:5555",
          "state": "device",
          "detail": "100.80.5.3:5555        device product:a16xsq model:SM_A166U device:a16x transport_id:55"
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
