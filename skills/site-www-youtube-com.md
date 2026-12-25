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

Created automatically when Nova Powers visited https://www.youtube.com/results?search_query=android%20wireless%20debugging%20adb%20pair%20connect&themeRefresh=1.

## Evidence
- Title: https://www.youtube.com/results?search_query=android%20wireless%20debugging%20adb%20pair%20connect&themeRefresh=1
- Learned note: my2z4oey-https-www-youtube-com-results-search-query-android-20wireles
- Reverse report: /Users/aironthompson/.nova-cli/interaction/site-awaken/www.youtube.com-my2z4phw.json
- Routes found: 5
- Clone: /Users/aironthompson/.nova-cli/clones/auto-www.youtube.com-my2z4pif
- Clone assets: 34

## How Powers reuses this
1. Detect the website from the job or the opened page.
2. Read the saved learning note and reverse report.
3. Reuse the local clone when the same site is needed again.
4. Re-run learning, reverse, and cloning only when the saved visit is stale.
