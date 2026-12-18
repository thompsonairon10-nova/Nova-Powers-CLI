# Phone and Mac routing

- On Android, use Powers' `phone_debug` tools for supported ADB tasks. Check `devices` and `state` first; the phone must already authorize the computer.
- Powers checks the existing NovaLink connection with `phone_link status`. To request a screen read from Nova, use `phone_link task` with a read-only request. A screenshot uses the existing approval gate.
- On macOS, Powers uses `run_command` with the local shell and macOS desktop actions. Process listings use `/bin/ps`.
- Leave pairing, ADB authorization, and connection settings unchanged when diagnosing a read.
- A connected link alone does not prove that the active screen can be read. Verify with a read on the device and report any blocked result.

ADB support is device independent. Any Android phone already authorized in ADB can be used. When multiple authorized phones are present, set `NOVA_ADB_SERIAL` to the intended device. The owner must authorize a new computer on the phone.
