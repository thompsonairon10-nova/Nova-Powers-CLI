---
name: job-file-fixture-txt
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-fixture-txt

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Documents/Codex/2026-12-26/g/work/fluid/nova-desktop/open file /var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt, /var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt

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
        "file": "/Users/aironthompson/.nova-cli/clones/fixture.txt",
        "output": "Copied /var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt → /Users/aironthompson/.nova-cli/clones/fixture.txt"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt",
        "noteId": "my6y66en-fixture-txt-file-learning"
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
            "target": "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt",
            "taskId": "rev-identify-my6y6e31",
            "evidence": {
              "taskId": "rev-identify-my6y6e31",
              "operation": "identify",
              "backend": "file",
              "backendVersion": null,
              "inputFingerprint": "68d8d2882e2e01c228ac593931ab1cfccdba4796411e0c32869f23b0ab928049",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 889,
              "findings": {
                "format": "ASCII text, with no line terminators",
                "arch": "unknown",
                "compiler": "unknown",
                "raw": "ASCII text, with no line terminators"
              },
              "evidenceRefs": [
                "/var/folders/xr/cl52kpmd4ylc0rn9prvfqd7r0000gn/T/nova-cli-live-smoke-N0oIFN/fixture.txt"
              ],
              "confidence": 60,
              "limitations": [
                "file command provides limited metadata; no compiler or architecture details"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-28T07:20:11.726Z",
              "updatedAt": "2026-12-28T07:20:12.615Z"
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
