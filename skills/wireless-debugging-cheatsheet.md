# Wireless Debugging Cheat-Sheet (distilled from the 20 verified videos)

## Core flow (Android 11+, no root)
1. Settings → About phone → Software information → tap **Build number 7x** (Samsung path)
2. Developer options → **Wireless debugging: ON** (phone must be on Wi-Fi)
3. Tap **'Pair device with pairing code'** → shows IP:PAIRING-PORT + 6-digit code
4. On computer: `adb pair IP:PAIRING_PORT` → enter 6-digit code
5. `adb connect IP:CONNECT_PORT` (different port, shown on the main wireless-debugging screen)
6. `adb devices` to verify

## The #1 gotcha (every troubleshooting video repeats it)
- **Pairing port ≠ connect port.** Pairing dialog port only works for `adb pair`. The connect port is on the main screen and **changes every session** — a stale saved port always fails.
- Pairing code expires fast — regenerate a fresh one each time.

## Common errors → fixes
- `command not found` → install platform-tools / fix PATH (Mac: `brew install android-platform-tools`)
- `no devices found` → `adb kill-server && adb start-server`, re-pair
- `device unauthorized` → accept the RSA prompt on the phone ('Always allow')
- `more than one device` → use `adb -s SERIAL` to target
- `failed to connect` → wrong IP/port (check phone IP in Wi-Fi settings; ports changed)
- Pairing code wrong → retype exactly; pair dialog must stay open while pairing
- Toggle won't enable → video -hN8iizXixA (often needs re-registering as dev device)
- Shizuku pairing fails → notification access issue (1wfksHblyfw fix)

## USB-free alternatives
- `adb tcpip 5555` (needs one initial USB connect; port stays 5555 — good for phones without the wireless toggle)
- **Termux**: `pkg install android-tools` → phone pairs with ITSELF, no computer (KCODAyc_6rU, BHc7uvX34bM)
- **LADB app**: local ADB on the phone itself (6UO5tb_eKxY)
- **webadb.in**: runs ADB in a Chrome tab, zero install (mAB9th_NUvw)

## Useful once connected
- `adb push`/`adb pull` file transfer over Wi-Fi
- `adb shell pm` package management, Activity Launcher, process viewing
- Multiple devices: pair each, target with `adb -s`

## Turn wireless OFF / clean disconnect
- `adb disconnect` (drops all wireless sessions)
- `adb -s DEVICE-IP:5555 usb` (switches device back to USB mode after tcpip)

## More learned routes
- **Android Studio**: Device Manager → Pair Devices Using Wi-Fi (uses same pair code; IDE manages ports for you — EKsfLktc2Vw)
- **Flutter**: same ADB pair/connect flow, then `flutter run` picks the wireless device (aIA0ho1rXAQ)
- **Android TV / Fire TV**: enable Network/Internet debugging in dev options, same pair flow; then `adb shell pm list packages`, `pm install/uninstall/disable` app management from the couch (iT0jbbciUKQ)
- **Shizuku pairing prompt never appears** → often the notification style: switch notification display from MIUI/vendor style to Android style, re-request pairing code (1wfksHblyfw)
- **Verify always**: `adb devices` after pair AND after connect — two separate steps, either can silently fail (J8rgKj20B2g)
- **mDNS discovery**: host `adb mdns services` lists active pairing/connect services — empty when device connects via persistent `tcpip 5555` instead (verified live on SM-A166U)

Sources: 20 oEmbed-verified videos in youtube-wireless-debugging-learning-set-20.md. Extracted from live descriptions 2026-12-25 (19/20 descriptions parsed).
