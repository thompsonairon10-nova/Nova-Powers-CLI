---
name: site-localhost
description: "Reuse the learned, reversed, and cloned visit for localhost."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [site, learning, reverse, clone]
    category: site
---

# site-localhost

Created automatically when Nova Powers visited http://localhost:3000/.

## Evidence
- Title: Nova — We Build Real Things
- Learned note: my5bg3y5-nova-we-build-real-things-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/localhost-my5bg3zz.json
- Routes found: 1
- Clone: /Users/aironthompson/.nova-cli/clones/auto-localhost-my5bg40o
- Clone assets: 6

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
