# YouTube Wireless Debugging — 20 Verified Learning Videos (2026-12-25)

All 20 IDs verified live via YouTube oEmbed (title + channel returned). Extraction route: curl search page with browser UA + grep videoId pattern + oEmbed verify. Browser evaluate returns empty on YouTube results pages — curl is the road.

## Setup & basics
1. https://www.youtube.com/watch?v=sESxDUa5Rv0 — Android: Using Wireless ADB | ArcadeSpinner (24K, pairing + disconnect)
2. https://www.youtube.com/watch?v=_JjpbufTMew — Setting Up a Wireless ADB Connection with Android over WiFi | Doug Lynch (138K, 5 chapters)
3. https://www.youtube.com/watch?v=F0EF0Gvvekw — ADB Over Wi-Fi: Wireless Debugging (Full Setup) | Hidden in the Code (8 chapters incl. troubleshooting)
4. https://www.youtube.com/watch?v=mAB9th_NUvw — How to Connect ADB (USB and Wireless, 2026) | TechnoCraze (20 chapters incl. common errors)
5. https://www.youtube.com/watch?v=J8rgKj20B2g — Setting Up Wireless ADB on Android Devices | BlueFletch (enterprise step-by-step)
6. https://www.youtube.com/watch?v=YtZ55JabfPc — Enable wireless debugging with ADB — Android Development | Alex
7. https://www.youtube.com/watch?v=EKsfLktc2Vw — Android Studio over WiFi | FMS Crafts
8. https://www.youtube.com/watch?v=aIA0ho1rXAQ — Flutter Wireless Debugging via Wi-Fi (no USB) | Code HQ

## Samsung-specific (our SM-A166U phone)
9. https://www.youtube.com/watch?v=l0UNTptqGn4 — How to Pair Wireless Debugging Devices on Samsung | Digital Critter
10. https://www.youtube.com/watch?v=3ZciUsaGX_U — Enable Wireless Debugging on Samsung Galaxy Tablet | Pro Support
11. https://www.youtube.com/watch?v=-hN8iizXixA — FIX Wireless Debugging Can't Enable | Renz

## Troubleshooting pair/connect errors
12. https://www.youtube.com/watch?v=xG-YZwdjXgc — Wireless ADB Pairing Failed? Fix Pairing Code, IP & Port Errors | Tech novaz
13. https://www.youtube.com/watch?v=P8pso4MHkg — Fix 'An error occurred connecting device' (Android Studio) | iRekha
14. https://www.youtube.com/watch?v=6UO5tb_eKxY — LADB: ADB without a PC via wireless debugging | Doug Lynch

## Phone-only (Termux/Shizuku — no computer needed)
15. https://www.youtube.com/watch?v=KCODAyc_6rU — Wireless Debugging with Termux | Termux official (47K)
16. https://www.youtube.com/watch?v=BHc7uvX34bM — Enter your phone's own ADB shell from Termux | tp (21K)
17. https://www.youtube.com/watch?v=1wfksHblyfw — Shizuku Pairing Code Not Working — Fix | TechWithJihan
18. https://www.youtube.com/watch?v=2EibGCOs8oo — Fix Shizuku Pairing Unsuccessful | Tech Wash

## Other devices
19. https://www.youtube.com/watch?v=iT0jbbciUKQ — Wireless Debugging on Android TV | Droidwin
20. https://www.youtube.com/watch?v=iFzz744quJ4 — Google TV Streamer 4K ADB over Wi-Fi | Nucleus (4.4K)

## Key concepts the set teaches
Developer options → Wireless debugging → 'Pair device with pairing code' → adb pair IP:PORT + 6-digit code → adb connect IP:PORT. Ports change per session. Disconnect via notification toggle. Termux android-tools path for phone-only shell. Shizuku route when PC pairing fights back.