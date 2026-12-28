---
name: site-www-youtube-com
description: "Reuse the learned, reversed, and cloned visit for www.youtube.com."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [site, learning, reverse, clone]
    category: site
---

# site-www-youtube-com

Created automatically when Nova Powers visited https://www.youtube.com/.

## Evidence
- Title: YouTube
- Learned note: my629ucm-youtube-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/www.youtube.com-my629vn8.json
- Routes found: 5
- Clone: /Users/aironthompson/.nova-cli/clones/auto-www.youtube.com-my629vnz
- Clone assets: 37

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
