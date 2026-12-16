cd ~ 2>/dev/null
ls -la test1_facts.txt 2>/dev/null
cat test1_facts.txt 2>/dev/null
echo ===
date '+%Y-%m-%d %H:%M:%S'
dumpsys battery 2>/dev/null | grep -i level
echo ===
pm list packages 2>/dev/null | grep -i -E 'nova|agent'
dumpsys package com.nova.agent 2>/dev/null | grep -m1 versionName
dumpsys package com.nova.assistant 2>/dev/null | grep -m1 versionName
getprop ro.build.version.release 2>/dev/null
