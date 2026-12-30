---
name: job-file-elevenlabs_live_voice-py
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-elevenlabs_live_voice-py

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/Nova-Powers-CLI/open file /Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py, /Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py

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
        "file": "/Users/aironthompson/.nova-cli/clones/elevenlabs_live_voice.py",
        "output": "Copied /Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py → /Users/aironthompson/.nova-cli/clones/elevenlabs_live_voice.py"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py",
        "noteId": "myaimnnt-elevenlabs-live-voice-py-file-learning"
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
            "target": "/Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py",
            "taskId": "rev-identify-myaimnox",
            "evidence": {
              "taskId": "rev-identify-myaimnox",
              "operation": "identify",
              "backend": "detect-it-easy",
              "backendVersion": "4.0.0",
              "inputFingerprint": "2ace6067494c6919fff7ee07cbea24670c7cd14630ef163080e48013701b1ba7",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 1000,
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
                      "size": "1808",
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
                    "size": "1808",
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
                      "size": "1808",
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
                "/Users/aironthompson/NovaCLI/repos/nova/elevenlabs_live_voice.py"
              ],
              "confidence": 85,
              "limitations": [
                "DIE identification is heuristic; verify with additional tools"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-30T19:16:01.521Z",
              "updatedAt": "2026-12-30T19:16:02.521Z"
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
        "applicationSpecificLearn
