---
name: job-website-search-q-a-star
description: "Reuse the automatic engine wake for this website job."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [job-awaken, website]
    category: job
---

# job-website-search-q-a-star

Created automatically when Nova Powers handled this job.

## Job
- Kinds: website
- Engines: clone, reverse, cli_anything, mika, learning, skill
- URLs: https://www.google.com/search?q=a+star
- Files: none

## Evidence
{
  "site": [
    {
      "ok": true,
      "url": "https://www.google.com/search?q=a+star",
      "detected": true,
      "engines": [
        "learning",
        "reverse",
        "cloning",
        "skill"
      ],
      "learn": {
        "ok": true,
        "engine": "learning",
        "title": "Google Search",
        "chars": 168,
        "noteId": "my3or0ul-google-search-site-learning",
        "file": "/Users/aironthompson/.nova-cli/memory/notes/my3or0ul-google-search-site-learning.md"
      },
      "reverse": {
        "ok": true,
        "engine": "reverse",
        "routes": 2,
        "probes": 2,
        "scripts": 0,
        "report": "/Users/aironthompson/.nova-cli/interaction/site-awaken/www.google.com-my3or0yi.json"
      },
      "clone": {
        "ok": true,
        "engine": "cloning",
        "dir": "/Users/aironthompson/.nova-cli/clones/auto-www.google.com-my3or0z4",
        "index": "/Users/aironthompson/.nova-cli/clones/auto-www.google.com-my3or0z4/index.html",
        "assets": 3,
        "failures": 0
      },
      "skill": {
        "ok": true,
        "engine": "skill",
        "name": "site-www-google-com",
        "markdownPath": "/Users/aironthompson/Nova-Powers-CLI/skills/site-www-google-com.md",
        "reused": true,
        "verified": true
      },
      "evidence": {
        "status": 200,
        "finalUrl": "https://www.google.com/search?q=a+star",
        "learned": true,
        "reversed": true,
        "cloned": true,
        "skilled": true,
        "skill": "site-www-google-com"
      }
    }
  ],
  "clone": {
    "ok": true,
    "engine": "clone",
    "via": "site-awaken"
  },
  "learning": {
    "ok": true,
    "engine": "learning",
    "via": "site-awaken"
  },
  "reverse": {
    "ok": true,
    "engine": "reverse",
    "results": [
      {
        "ok": true,
        "engine": "reverse",
        "url": "https://www.google.com/search?q=a+star",
        "note": "Website reverse ran in the site visit path."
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
          "serial": "R5GL66CH6NZ",
          "state": "device",
          "detail": "R5GL66CH6NZ            device usb:336592896X product:a16xsq model:SM_A166U device:a16x transport_id:24"
        },
        {
          "serial": "100.80.5.3:5555",
          "state": "device",
          "detail": "100.80.5.3:5555        device product:a16xsq model:SM_A166U device:a16x transport_id:20"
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
