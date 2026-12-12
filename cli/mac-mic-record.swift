import AVFoundation
import Foundation

// Usage: mac-mic-record <seconds> <out.wav>
// Records from default input via AVAudioEngine, writes 16kHz mono WAV.
let args = CommandLine.arguments
guard args.count >= 3, let seconds = Double(args[1]) else {
    fputs("usage: mac-mic-record <seconds> <out.wav>\n", stderr); exit(2)
}
let out = args[2]
let sem = DispatchSemaphore(value: 0)
var exitCode: Int32 = 0
AVCaptureDevice.requestAccess(for: .audio) { granted in
    guard granted else { fputs("mic permission denied\n", stderr); exitCode = 3; sem.signal(); return }
    do {
        let engine = AVAudioEngine()
        let node = engine.inputNode
        let hwFormat = node.outputFormat(forBus: 0)
        guard let outFormat = AVAudioFormat(standardFormatWithSampleRate: 16000, channels: 1) else {
            fputs("unsupported output format\n", stderr); exitCode = 4; sem.signal(); return
        }
        let file = try AVAudioFile(forWriting: URL(fileURLWithPath: out), settings: outFormat.settings)
        let converter = AVAudioConverter(from: hwFormat, to: outFormat)!
        node.installTap(onBus: 0, bufferSize: 4096, format: hwFormat) { buffer, _ in
            guard let outBuf = AVAudioPCMBuffer(pcmFormat: outFormat, frameCapacity: AVAudioFrameCount(Double(buffer.frameLength) * 16000 / hwFormat.sampleRate + 4096)) else { return }
            var convErr: NSError?
            converter.convert(to: outBuf, error: &convErr) { _, outStatus in
                outStatus.pointee = .haveData; return buffer
            }
            if outBuf.frameLength > 0 { try? file.write(from: outBuf) }
        }
        engine.prepare()
        try engine.start()
        Thread.sleep(forTimeInterval: seconds)
        node.removeTap(onBus: 0)
        engine.stop()
        print("recorded \(out)")
    } catch {
        exitCode = 1
        fputs("record error: \(error)\n", stderr)
    }
    sem.signal()
}
_ = sem.wait(timeout: .now() + seconds + 15)
exit(exitCode)
