---
name: job-file-com-nova-powers-voice-plist
description: "Reuse the automatic engine wake for this file job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, file]
    category: job
---

# job-file-com-nova-powers-voice-plist

Created automatically when Nova Powers handled this job.

## Job
- Kinds: file
- Engines: clone, adversarial_swarm, reverse, cli_anything, mika, learning, recursive_self_evolution, self_heal, evolve, skill
- URLs: none
- Files: /Users/aironthompson/Library/LaunchAgents/com.nova.powers.voice.plist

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
        "file": "/Users/aironthompson/.nova-cli/clones/com.nova.powers.voice.plist",
        "output": "Copied /Users/aironthompson/Library/LaunchAgents/com.nova.powers.voice.plist → /Users/aironthompson/.nova-cli/clones/com.nova.powers.voice.plist"
      }
    ]
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "notes": [
      {
        "file": "/Users/aironthompson/Library/LaunchAgents/com.nova.powers.voice.plist",
        "noteId": "my1wx4fj-com-nova-powers-voice-plist-file-learning"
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
            "target": "/Users/aironthompson/Library/LaunchAgents/com.nova.powers.voice.plist",
            "taskId": "rev-identify-my1wx4fx",
            "evidence": {
              "taskId": "rev-identify-my1wx4fx",
              "operation": "identify",
              "backend": "detect-it-easy",
              "backendVersion": "4.0.0",
              "inputFingerprint": "548321699c97c6f30ec0e84839e316ba82c8c59897c1c6ebeede2512c5295d7c",
              "state": "PASS",
              "exitCode": 0,
              "durationMs": 606,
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
                      "size": "1017",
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
                          "name": "XML",
                          "string": "Source: XML (1.0)",
                          "type": "source",
                          "version": "1.0"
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
                    "size": "1017",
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
                        "name": "XML",
                        "string": "Source: XML (1.0)",
                        "type": "source",
                        "version": "1.0"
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
                      "size": "1017",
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
                          "name": "XML",
                          "string": "Source: XML (1.0)",
                          "type": "source",
                          "version": "1.0"
                        }
                      ]
                    }
                  ]
                }
              },
              "evidenceRefs": [
                "/Users/aironthompson/Library/LaunchAgents/com.nova.powers.voice.plist"
              ],
              "confidence": 85,
              "limitations": [
                "DIE identification is heuristic; verify with additional tools"
              ],
              "resourceUsage": null,
              "errors": [],
              "blockers": [],
              "recommendedNextAction": null,
              "createdAt": "2026-12-24T18:46:08.829Z",
              "updatedAt": "2026-12-24T18:46:09.435Z"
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
  
