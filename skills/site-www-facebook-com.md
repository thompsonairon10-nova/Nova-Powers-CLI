---
name: site-www-facebook-com
description: "Reuse the learned, reversed, and cloned visit for www.facebook.com."
version: 1.0.0
platforms: [macos, linux]
metadata:
  nova:
    tags: [site, learning, reverse, clone]
    category: site
---

# site-www-facebook-com

Created automatically when Nova Powers visited https://www.facebook.com/.

## Evidence
- Title: Facebook - log in or sign up
- Learned note: my3p28pp-facebook-log-in-or-sign-up-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/www.facebook.com-my3p2asu.json
- Routes found: 5
- Clone: /Users/aironthompson/.nova-cli/clones/auto-www.facebook.com-my3p2auu
- Clone assets: 36

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
