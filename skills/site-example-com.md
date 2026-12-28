---
name: site-example-com
description: "Reuse the learned, reversed, and cloned visit for example.com."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [site, learning, reverse, clone]
    category: site
---

# site-example-com

Created automatically when Nova Powers visited https://example.com/.

## Evidence
- Title: Example Domain
- Learned note: my6283ln-example-domain-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/example.com-my6283or.json
- Routes found: 0
- Clone: /Users/aironthompson/.nova-cli/clones/auto-example.com-my6283rs
- Clone assets: 0

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
