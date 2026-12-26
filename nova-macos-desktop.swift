import Foundation
import Vision
import AppKit
import ApplicationServices

func reply(_ value: [String: Any]) {
    if let data = try? JSONSerialization.data(withJSONObject: value),
       let text = String(data: data, encoding: .utf8) { print(text) }
}
func fail(_ message: String) -> Never {
    reply(["ok": false, "error": message])
    exit(1)
}
var args = Array(CommandLine.arguments.dropFirst())
var livePID: Int32?
if args.first == "live-input" {
    guard args.count == 2, let pid = Int32(args[1]),
          let input = try? JSONDecoder().decode([String].self, from: FileHandle.standardInput.readDataToEndOfFile()),
          let kind = input.first, ["click","move","button","keys","focus","type","scroll","ax-press"].contains(kind) else { fail("Invalid input") }
    livePID = pid
    args = input
}
func pointer() -> [String: Double] {
    guard let p = CGEvent(source: nil)?.location else { return [:] }
    return ["x": Double(p.x), "y": Double(p.y)]
}
func checkFront() {
    if let pid = livePID, NSWorkspace.shared.frontmostApplication?.processIdentifier != pid {
        fail("Foreground application changed")
    }
}
guard let action = args.first else { fail("Missing desktop action.") }
func trusted() {
    checkFront()
    if !AXIsProcessTrusted() {
        fail("Accessibility permission is required for desktop control. Grant it in macOS Settings for the process running Powers.")
    }
}
func postKey(_ code: CGKeyCode, _ flags: CGEventFlags = []) {
    guard let down = CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: true),
          let up = CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: false) else { fail("Could not create keyboard event.") }
    down.flags = flags; up.flags = flags
    down.post(tap: .cghidEventTap); up.post(tap: .cghidEventTap)
}
let codes: [String: CGKeyCode] = [
    "a":0,"s":1,"d":2,"f":3,"h":4,"g":5,"z":6,"x":7,"c":8,"v":9,"b":11,
    "q":12,"w":13,"e":14,"r":15,"y":16,"t":17,"1":18,"2":19,"3":20,"4":21,
    "6":22,"5":23,"9":25,"7":26,"8":28,"0":29,"o":31,"u":32,"i":34,"p":35,
    "return":36,"enter":36,"l":37,"j":38,"k":40,"n":45,"m":46,"tab":48,
    "space":49,"delete":51,"backspace":51,"escape":53,"esc":53,
    "left":123,"right":124,"down":125,"up":126
]
func mousePoint(_ rawX: String, _ rawY: String) -> CGPoint {
    guard let x = Double(rawX), let y = Double(rawY),
          x.isFinite, y.isFinite, abs(x) < 100000, abs(y) < 100000 else { fail("Pointer requires valid coordinates.") }
    return CGPoint(x: x, y: y)
}
func postMouse(_ type: CGEventType, _ point: CGPoint, _ button: CGMouseButton, _ click: Int64 = 0) {
    guard let event = CGEvent(mouseEventSource: nil, mouseType: type, mouseCursorPosition: point, mouseButton: button) else { fail("Could not create mouse event.") }
    if click > 0 { event.setIntegerValueField(.mouseEventClickState, value: click) }
    event.post(tap: .cghidEventTap)
}
// OpenUltron-inspired semantic controls: read explicitly named, actionable
// AX nodes only, never AXValue contents; no screenshots in this path.
let semanticRoles: Set<String> = ["AXButton", "AXCheckBox", "AXRadioButton", "AXMenuItem",
    "AXPopUpButton", "AXDisclosureTriangle", "AXLink"]
func attribute(_ element: AXUIElement, _ name: String) -> CFTypeRef? {
    var result: CFTypeRef?
    guard AXUIElementCopyAttributeValue(element, name as CFString, &result) == .success else { return nil }
    return result
}
func elementAttribute(_ element: AXUIElement, _ name: String) -> AXUIElement? {
    guard let value = attribute(element, name), CFGetTypeID(value) == AXUIElementGetTypeID() else { return nil }
    return (value as! AXUIElement)
}
func stringAttribute(_ element: AXUIElement, _ name: String) -> String {
    return attribute(element, name) as? String ?? ""
}
func elementRect(_ element: AXUIElement) -> CGRect? {
    guard let pv = attribute(element, "AXPosition"), CFGetTypeID(pv) == AXValueGetTypeID(),
          let sv = attribute(element, "AXSize"), CFGetTypeID(sv) == AXValueGetTypeID() else { return nil }
    var point = CGPoint.zero
    var size = CGSize.zero
    guard AXValueGetValue(pv as! AXValue, .cgPoint, &point),
          AXValueGetValue(sv as! AXValue, .cgSize, &size),
          point.x.isFinite, point.y.isFinite, size.width.isFinite, size.height.isFinite,
          size.width > 0, size.height > 0 else { return nil }
    return CGRect(origin: point, size: size)
}
func canPress(_ element: AXUIElement) -> Bool {
    var actions: CFArray?
    guard AXUIElementCopyActionNames(element, &actions) == .success,
          let names = actions as? [String], names.contains("AXPress") else { return false }
    return (attribute(element, "AXEnabled") as? Bool) == true
}
func safeLabel(_ text: String) -> String? {
    let value = text.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !value.isEmpty, value.count <= 100, value.range(of: "[\\x00-\\x1f]", options: .regularExpression) == nil,
          value.range(of: "(?i)\\b(?:nvapi-|sk[-_]|bearer\\s|password|passcode|payment|credit card|PIN)\\b|\\d{6,}", options: .regularExpression) == nil else { return nil }
    return value
}
struct SemanticControl {
    let path: String
    let role: String
    let label: String
    let element: AXUIElement
    var output: [String: Any] { ["path": path, "role": role, "label": label] }
}
func semanticWindow(_ pid: Int32) -> (controls: [SemanticControl], secure: Bool, bounded: Bool)? {
    let app = AXUIElementCreateApplication(pid)
    AXUIElementSetMessagingTimeout(app, 0.25)
    guard let window = elementAttribute(app, "AXFocusedWindow"),
          let bounds = elementRect(window) else { return nil }
    var stack: [(AXUIElement, [Int])] = [(window, [])]
    var controls = [SemanticControl]()
    var visited = 0
    var secure = false
    var bounded = false
    let deadline = Date().addingTimeInterval(4)
    while let (node, path) = stack.popLast() {
        guard visited < 300, controls.count < 60, Date() < deadline else { bounded = true; break }
        visited += 1
        let role = stringAttribute(node, "AXRole")
        let subrole = stringAttribute(node, "AXSubrole")
        if subrole == "AXSecureTextField" || role == "AXSecureTextField" { secure = true; continue }
        if semanticRoles.contains(role), canPress(node), let rect = elementRect(node),
           bounds.contains(CGPoint(x: rect.midX, y: rect.midY)),
           CGDisplayBounds(CGMainDisplayID()).contains(CGPoint(x: rect.midX, y: rect.midY)),
           let label = safeLabel(stringAttribute(node, "AXTitle").isEmpty
               ? stringAttribute(node, "AXDescription") : stringAttribute(node, "AXTitle")) {
            controls.append(SemanticControl(path: path.map(String.init).joined(separator: "."), role: role, label: label, element: node))
        }
        if let children = attribute(node, "AXChildren") as? [AXUIElement], !children.isEmpty {
            if path.count >= 10 { bounded = true; continue }
            if children.count > 300 { bounded = true }
            for i in children.prefix(300).indices.reversed() { stack.append((children[i], path + [i])) }
        }
    }
    return (controls, secure, bounded)
}
switch action {
case "ax-info":
    trusted()
    guard let app = NSWorkspace.shared.frontmostApplication,
          let snapshot = semanticWindow(app.processIdentifier) else { fail("Accessibility controls unavailable for this window.") }
    guard NSWorkspace.shared.frontmostApplication?.processIdentifier == app.processIdentifier else { fail("Foreground application changed") }
    reply(["ok": true, "pid": Int(app.processIdentifier), "app": app.localizedName ?? "",
           "controls": snapshot.secure ? [] : snapshot.controls.map { $0.output },
           "secure": snapshot.secure, "bounded": snapshot.bounded, "pointer": pointer()])
case "ax-press":
    trusted()
    guard let pid = livePID, args.count == 6, let originalX = Double(args[4]), let originalY = Double(args[5]),
          let snapshot = semanticWindow(pid), !snapshot.secure, !snapshot.bounded,
          let target = snapshot.controls.first(where: { $0.path == args[1] && $0.role == args[2] && $0.label == args[3] }) else {
        fail("Control changed or cannot be safely confirmed.")
    }
    checkFront()
    guard let current = CGEvent(source: nil)?.location,
          originalX.isFinite, originalY.isFinite,
          hypot(Double(current.x) - originalX, Double(current.y) - originalY) <= 40 else {
        fail("Owner moved the pointer.")
    }
    guard AXUIElementPerformAction(target.element, "AXPress" as CFString) == .success else { fail("Accessibility press failed.") }
    reply(["ok": true])
case "live-info":
    guard let app = NSWorkspace.shared.frontmostApplication else { fail("No foreground app") }
    let bounds = CGDisplayBounds(CGMainDisplayID())
    var labels = [[String: Any]]()
    if args.count == 2 {
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .fast
        request.usesLanguageCorrection = false
        do {
            try VNImageRequestHandler(url: URL(fileURLWithPath: args[1]), options: [:]).perform([request])
            for item in (request.results ?? []).prefix(80) {
                guard let line = item.topCandidates(1).first, line.confidence >= 0.45 else { continue }
                labels.append(["text": String(line.string.prefix(100)),
                               "x": Int(item.boundingBox.midX * 1000),
                               "y": Int((1 - item.boundingBox.midY) * 1000)])
            }
        } catch { fail("Could not read screen text") }
    }
    reply(["ok": true, "pid": Int(app.processIdentifier), "app": app.localizedName ?? "",
           "width": bounds.width, "height": bounds.height, "labels": labels, "pointer": pointer()])
case "status":
    reply(["ok": true, "platform": "macos", "accessibility": AXIsProcessTrusted()])
case "prompt":
    let options = [kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String: true] as CFDictionary
    reply(["ok": true, "platform": "macos", "accessibility": AXIsProcessTrustedWithOptions(options)])
case "screen-info":
    let bounds = CGDisplayBounds(CGMainDisplayID())
    reply(["ok": true, "left": bounds.minX, "top": bounds.minY, "width": bounds.width, "height": bounds.height])
case "scroll":
    trusted()
    guard args.count == 2, let amount = Int32(args[1]), abs(Int64(amount)) <= 20 else { fail("Scroll requires -20 to 20 lines.") }
    guard let event = CGEvent(scrollWheelEvent2Source: nil, units: .line, wheelCount: 1, wheel1: amount, wheel2: 0, wheel3: 0) else { fail("Could not create scroll event.") }
    event.post(tap: .cghidEventTap); reply(["ok": true])
case "windows":
    let apps = NSWorkspace.shared.runningApplications.filter { $0.activationPolicy == .regular }
    reply(["ok": true, "apps": apps.compactMap { app -> [String: Any]? in
        guard let name = app.localizedName else { return nil }
        return ["name": name, "pid": Int(app.processIdentifier), "bundle": app.bundleIdentifier ?? ""]
    }])
case "focus":
    trusted()
    guard args.count == 2 else { fail("Focus requires an application name or bundle identifier.") }
    let name = args[1].lowercased()
    let matches = NSWorkspace.shared.runningApplications.filter {
        ($0.localizedName ?? "").lowercased() == name || ($0.bundleIdentifier ?? "").lowercased() == name
    }
    guard matches.count == 1, let app = matches.first else { fail("Application name must identify one running app.") }
    guard app.activate(options: []) else { fail("Application activation failed.") }
    reply(["ok": true, "name": app.localizedName ?? name])
case "move":
    trusted()
    guard args.count == 3 || args.count == 4 else { fail("Move requires valid coordinates.") }
    let point = mousePoint(args[1], args[2])
    let drag = args.count == 4 ? args[3] : ""
    if drag == "right" { postMouse(.rightMouseDragged, point, .right) }
    else if drag == "left" { postMouse(.leftMouseDragged, point, .left) }
    else if drag.isEmpty { postMouse(.mouseMoved, point, .left) }
    else { fail("Move drag must be left or right.") }
    reply(["ok": true])
case "button":
    trusted()
    guard args.count == 5, ["left","right"].contains(args[3]), ["down","up"].contains(args[4]) else { fail("Button requires coordinates, button and down or up.") }
    let point = mousePoint(args[1], args[2])
    let right = args[3] == "right"
    let down = args[4] == "down"
    postMouse(right ? (down ? .rightMouseDown : .rightMouseUp) : (down ? .leftMouseDown : .leftMouseUp), point, right ? .right : .left, 1)
    reply(["ok": true])
case "click":
    trusted()
    guard args.count == 5, ["left","right"].contains(args[3]) else { fail("Click requires valid coordinates, button and count.") }
    let point = mousePoint(args[1], args[2])
    let right = args[3] == "right"
    let count = args[4] == "2" ? 2 : 1
    postMouse(.mouseMoved, point, right ? .right : .left)
    for i in 1...count {
        postMouse(right ? .rightMouseDown : .leftMouseDown, point, right ? .right : .left, Int64(i))
        postMouse(right ? .rightMouseUp : .leftMouseUp, point, right ? .right : .left, Int64(i))
        if i < count { usleep(60000) }
    }
    reply(["ok": true])
case "keys":
    trusted()
    guard args.count == 2 else { fail("Keys requires a sequence such as cmd+shift+a.") }
    let parts = args[1].lowercased().split(separator: "+").map(String.init)
    guard let key = parts.last, let code = codes[key] else { fail("Unsupported key.") }
    var flags: CGEventFlags = []
    for modifier in parts.dropLast() {
        switch modifier {
        case "cmd", "command": flags.insert(.maskCommand)
        case "ctrl", "control": flags.insert(.maskControl)
        case "alt", "option": flags.insert(.maskAlternate)
        case "shift": flags.insert(.maskShift)
        default: fail("Unsupported modifier.")
        }
    }
    postKey(code, flags); reply(["ok": true])
case "type":
    trusted()
    guard args.count == 2, args[1].utf16.count <= 4000 else { fail("Text must be at most 4000 UTF-16 units.") }
    if let pid = NSWorkspace.shared.frontmostApplication?.processIdentifier,
       let focused = elementAttribute(AXUIElementCreateApplication(pid), "AXFocusedUIElement"),
       stringAttribute(focused, "AXSubrole") == "AXSecureTextField" {
        fail("Enter secure credentials yourself.")
    }
    // Send complete Unicode scalars so surrogate pairs stay together.
    for scalar in args[1].unicodeScalars {
        checkFront()
        let chars = Array(String(scalar).utf16)
        for down in [true, false] {
            guard let event = CGEvent(keyboardEventSource: nil, virtualKey: 0, keyDown: down) else { fail("Could not create text event.") }
            chars.withUnsafeBufferPointer { event.keyboardSetUnicodeString(stringLength: $0.count, unicodeString: $0.baseAddress!) }
            event.post(tap: .cghidEventTap)
        }
    }
    reply(["ok": true])
default: fail("Unsupported desktop action.")
}
