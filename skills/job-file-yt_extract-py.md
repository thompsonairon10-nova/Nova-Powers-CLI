---
name: job-file-yt_extract-py
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-yt_extract-py

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py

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
        "file": "/Users/aironthompson/.nova-cli/clones/yt_extract.py",
        "output": "Copied /Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py → /Users/aironthompson/.nova-cli/clones/yt_extract.py"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py",
        "noteId": "my31fnr6-yt-extract-py-file-learning"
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
            "target": "/Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py",
            "taskId": "rev-identify-my31fvzg",
            "evidence": {
              "taskId": "rev-identify-my31fvzg",
              "operation": "identify",
              "backend": "detect-it-easy",
              "backendVersion": "4.0.0",
              "inputFingerprint": "b1d5941f89a995ff157c20d2ea9d4724df079231f233dd1c3f940425201d8771",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 1223,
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
                      "size": "5984",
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
                    "size": "5984",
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
                      "size": "5984",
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
                "/Users/aironthompson/Nova-Powers-CLI/tools/yt_extract.py"
              ],
              "confidence": 85,
              "limitations": [
                "DIE identification is heuristic; verify with additional tools"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-25T13:40:28.973Z",
              "updatedAt": "2026-12-25T13:40:30.196Z"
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
        "adbPath": tru
