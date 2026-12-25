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

Created automatically when Nova Powers visited http://localhost:8619/index.html.

## Evidence
- Title: Fluid Particles
- Learned note: my36ri91-fluid-particles-site-learning
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/localhost-my36riam.json
- Routes found: 0
- Clone: /Users/aironthompson/.nova-cli/clones/auto-localhost-my36riba
- Clone assets: 16

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
