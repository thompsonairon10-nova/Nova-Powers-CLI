---
name: job-file-bake-vc341-run-py
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-bake-vc341-run-py

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Nova-Powers-CLI/open file /Users/aironthompson/nova/bake-vc341-run.py, /Users/aironthompson/nova/bake-vc341-run.py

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
        "file": "/Users/aironthompson/.nova-cli/clones/bake-vc341-run.py",
        "output": "Copied /Users/aironthompson/nova/bake-vc341-run.py → /Users/aironthompson/.nova-cli/clones/bake-vc341-run.py"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/Users/aironthompson/nova/bake-vc341-run.py",
        "noteId": "myaj5j1z-bake-vc341-run-py-file-learning"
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
            "target": "/Users/aironthompson/nova/bake-vc341-run.py",
            "taskId": "rev-identify-myaj5j2o",
            "evidence": {
              "taskId": "rev-identify-myaj5j2o",
              "operation": "identify",
              "backend": "detect-it-easy",
              "backendVersion": "4.0.0",
              "inputFingerprint": "16f293afaf094ec6b20862ec980ff60d493ccfde5450ec9a3748b5ffe818bda0",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 615,
              "findings": {
                "format": "Binary",
                "arch": "unknown",
                "compiler": "unknown",
                "metadata": {
                  "detects": [
                    {
                      "filetype": "Binary",
                      "info": "",
                      "offset": "0",
                      "parentfilepart": "Header",
                      "size": "6024",
                      "values": [
                        {
                          "info": "LF",
                          "name": "Plain text",
                          "string": "Format: Plain text [LF]",
                          "type": "format",
                          "version": ""
                        },
                        {
                          "info": "",
                          "name": "Python3",
                          "string": "Script: Python3",
                          "type": "script",
                          "version": ""
                        }
                      ]
                    }
                  ]
                },
                "detects": [
                  {
                    "filetype": "Binary",
                    "info": "",
                    "offset": "0",
                    "parentfilepart": "Header",
                    "size": "6024",
                    "values": [
                      {
                        "info": "LF",
                        "name": "Plain text",
                        "string": "Format: Plain text [LF]",
                        "type": "format",
                        "version": ""
                      },
                      {
                        "info": "",
                        "name": "Python3",
                        "string": "Script: Python3",
                        "type": "script",
                        "version": ""
                      }
                    ]
                  }
                ],
                "raw": {
                  "detects": [
                    {
                      "filetype": "Binary",
                      "info": "",
                      "offset": "0",
                      "parentfilepart": "Header",
                      "size": "6024",
                      "values": [
                        {
                          "info": "LF",
                          "name": "Plain text",
                          "string": "Format: Plain text [LF]",
                          "type": "format",
                          "version": ""
                        },
                        {
                          "info": "",
                          "name": "Python3",
                          "string": "Script: Python3",
                          "type": "script",
                          "version": ""
                        }
                      ]
                    }
                  ]
                }
              },
              "evidenceRefs": [
                "/Users/aironthompson/nova/bake-vc341-run.py"
              ],
              "confidence": 85,
              "limitations": [
                "DIE identification is heuristic; verify with additional tools"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-30T19:30:42.000Z",
              "updatedAt": "2026-12-30T19:30:42.615Z"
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
     
