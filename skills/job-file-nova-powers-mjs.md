---
name: job-file-nova-powers-mjs
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-nova-powers-mjs

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: none
- Files: /Users/aironthompson/NovaProjects/task-85efb53a-dc37-4ac2-b021-d85556033a29/open file /Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs, /Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs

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
        "file": "/Users/aironthompson/.nova-cli/clones/nova-powers.mjs",
        "output": "Copied /Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs → /Users/aironthompson/.nova-cli/clones/nova-powers.mjs"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs",
        "noteId": "my6vrr1n-nova-powers-mjs-file-learning"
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
            "target": "/Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs",
            "taskId": "rev-identify-my6vrvxv",
            "evidence": {
              "taskId": "rev-identify-my6vrvxv",
              "operation": "identify",
              "backend": "detect-it-easy",
              "backendVersion": "4.0.0",
              "inputFingerprint": "4d6fa380996df50348543bfbb3d0b20cd8e8e6b6bdd5f66dd09cf718413089dd",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 636,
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
                      "size": "351649",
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
                          "name": "Node",
                          "string": "Script: Node",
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
                    "size": "351649",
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
                        "name": "Node",
                        "string": "Script: Node",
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
                      "size": "351649",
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
                          "name": "Node",
                          "string": "Script: Node",
                          "type": "script",
                          "version": ""
                        }
                      ]
                    }
                  ]
                }
              },
              "evidenceRefs": [
                "/Applications/Powers Liquid Classic Rain.app/Contents/Resources/app/Nova-Powers-CLI/nova-powers.mjs"
              ],
              "confidence": 85,
              "limitations": [
                "DIE identification is heuristic; verify with additional tools"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-28T06:12:55.795Z",
              "updatedAt": "2026-12-28T06:12:56.432Z"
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
        "de
