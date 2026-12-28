---
name: site-www-google-com
description: "Reuse the learned, reversed, and cloned visit for www.google.com."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [site, learning, reverse, clone]
    category: site
---

# site-www-google-com

Created automatically when Nova Powers visited https://www.google.com/search?q=a+star.

## Evidence
- Title: Google Search
- Learned note: my3or0ul-google-search-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/www.google.com-my3or0yi.json
- Routes found: 2
- Clone: /Users/aironthompson/.nova-cli/clones/auto-www.google.com-my3or0z4
- Clone assets: 3

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
