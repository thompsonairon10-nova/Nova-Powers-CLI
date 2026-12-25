---
name: job-file-screen-png
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-screen-png

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/powers-shot-6aYnt2/screen.png

## Evidence
{
  "clone": {
    "ok": true,
    "engine": "clone",
    "results": [
      {
        "ok": true,
        "engine": "cloning",
        "what": "file",
        "file": "/Users/aironthompson/.nova-cli/clones/screen.png",
        "output": "Copied /var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/powers-shot-6aYnt2/screen.png → /Users/aironthompson/.nova-cli/clones/screen.png"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/powers-shot-6aYnt2/screen.png",
        "noteId": "my36d3d8-screen-png-file-learning"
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
            "target": "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/powers-shot-6aYnt2/screen.png",
            "taskId": "rev-identify-my36d8e7",
            "evidence": {
              "taskId": "rev-identify-my36d8e7",
              "operation": "identify",
              "backend": "file",
              "backendVersion": null,
              "inputFingerprint": "c2438e0cfd972723aaa2ac3688cd95126f4f5a5703d7d01a43b7efc5b415df34",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 789,
              "findings": {
                "format": "PNG image data, 2048 x 1280, 8-bit/color RGBA, non-interlaced",
                "arch": "unknown",
                "compiler": "unknown",
                "raw": "PNG image data, 2048 x 1280, 8-bit/color RGBA, non-interlaced"
              },
              "evidenceRefs": [
                "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/powers-shot-6aYnt2/screen.png"
              ],
              "confidence": 60,
              "limitations": [
                "file command provides limited metadata; no compiler or architecture details"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-25T15:58:23.167Z",
              "updatedAt": "2026-12-25T15:58:23.956Z"
            }
          }
        ],
        "summary": {
          "total": 1,
          "passed": 1,
          "failed": 0,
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
          "detail": "100.80.5.3:5555        device product:a16xsq model:SM_A166U device:a16x transport_id:14"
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
