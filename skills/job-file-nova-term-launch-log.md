---
name: job-file-nova-term-launch-log
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-nova-term-launch-log

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, adversarial_swarm, reverse, cli_anything, mika, learning, recursive_self_evolution, self_heal, evolve, skill
- URLs: none
- Files: /tmp/nova-term-launch.log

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
        "file": "/Users/aironthompson/.nova-cli/clones/nova-term-launch.log",
        "output": "Copied /tmp/nova-term-launch.log → /Users/aironthompson/.nova-cli/clones/nova-term-launch.log"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/tmp/nova-term-launch.log",
        "noteId": "my1xp03s-nova-term-launch-log-file-learning"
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
            "target": "/tmp/nova-term-launch.log",
            "taskId": "rev-identify-my1xpdl0",
            "evidence": {
              "taskId": "rev-identify-my1xpdl0",
              "operation": "identify",
              "backend": "file",
              "backendVersion": null,
              "inputFingerprint": "54d0ed1c4043cc5c72becc3d964d732788cdfc1319b3bdfec59a9772f83b82d0",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 1973,
              "findings": {
                "format": "Unicode text, UTF-8 text",
                "arch": "unknown",
                "compiler": "unknown",
                "raw": "Unicode text, UTF-8 text"
              },
              "evidenceRefs": [
                "/tmp/nova-term-launch.log"
              ],
              "confidence": 60,
              "limitations": [
                "file command provides limited metadata; no compiler or architecture details"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-24T19:08:07.046Z",
              "updatedAt": "2026-12-24T19:08:09.020Z"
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
          "detail": "100.80.5.3:5555        device product:a16xsq model:SM_A166U device:a16x transport_id:2"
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
  },
  "adversarial_swarm": {
    "ok": true,
    "engine": "adversarial_swarm",
    "verdict": "APPROVED",
    "plan": "Builder-1: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-2: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-3: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-4: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-5: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-6: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-7: Solution slice for \"open file /tmp/nova-term-launch.log\"\n\nBuilder-8: Soluti"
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
  }
}
