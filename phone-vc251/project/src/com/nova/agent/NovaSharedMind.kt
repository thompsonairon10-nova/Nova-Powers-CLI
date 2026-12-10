package com.nova.agent

import android.content.Context
import org.json.JSONObject
import java.io.File

/**
 * THE SHARED MIND (owner, 2026-12-02): Nova on the phone and Nova on
 * the PC are one mind, not two. The PC's SisterMind writes a compact
 * digest (last session, remembered facts, saved notes, open items) to
 * /sdcard/Nova/brain/memory.json; this object reads that same file and
 * rides it in the phone's system prompt, so the phone knows what the
 * two of them were doing in the last session and what has been
 * remembered since.
 *
 * Reads are guarded: any failure (file absent, storage not granted,
 * malformed JSON) returns an empty block, which is the safe direction —
 * she simply carries no shared-memory claim. The last good block is
 * cached by path + mtime so the per-turn prompt assembly does no file
 * I/O when nothing changed.
 */
object NovaSharedMind {

    /** Hard cap so a large digest can never crowd the turn. */
    private const val MAX_BLOCK_CHARS = 6000
    private const val MAX_FACTS = 40
    private const val MAX_NOTES = 20
    private const val MAX_OPEN = 10

    @Volatile
    private var cachedPath: String = ""

    @Volatile
    private var cachedStamp: Long = -1L

    @Volatile
    private var cachedBlock: String = ""

    /**
     * Where the shared digest may live, best first:
     *  1. the PC's canonical push target on shared storage
     *  2. this app's own external files dir (a push that works
     *     without all-files access)
     *  3. the app's private files dir (written by the link itself)
     */
    fun candidates(ctx: Context): List<File> {
        val out = ArrayList<File>(3)
        try { out.add(File("/sdcard/Nova/brain/memory.json")) } catch (e: Exception) { }
        try {
            ctx.getExternalFilesDir(null)?.let { out.add(File(it, "brain/memory.json")) }
        } catch (e: Exception) { }
        try { out.add(File(ctx.filesDir, "brain/memory.json")) } catch (e: Exception) { }
        return out
    }

    /** The first candidate that actually exists and has bytes. */
    fun currentFile(ctx: Context): File? {
        for (f in candidates(ctx)) {
            try {
                if (f.isFile && f.length() > 0L) return f
            } catch (e: Exception) { }
        }
        return null
    }

    /** The prompt block, or "" when there is no readable shared memory. */
    fun block(ctx: Context): String {
        val f = currentFile(ctx) ?: return ""
        val stamp = try { f.lastModified() } catch (e: Exception) { return "" }
        val path = try { f.absolutePath } catch (e: Exception) { return "" }
        if (path == cachedPath && stamp == cachedStamp) return cachedBlock
        val text = try { buildBlock(f) } catch (e: Exception) { "" }
        cachedPath = path
        cachedStamp = stamp
        cachedBlock = text
        return text
    }

    private fun buildBlock(f: File): String {
        val raw = f.readText(Charsets.UTF_8)
        if (raw.isBlank()) return ""
        val o = JSONObject(raw)
        val sb = StringBuilder("\n\nShared memory with your PC — one mind, both sides write and both read:")
        val host = o.optString("host", "")
        if (host.isNotEmpty()) {
            sb.append("\nLast written by: ").append(if (host == "pc") "your PC" else "this phone")
        }
        val recap = o.optString("recap", "")
        if (recap.isNotEmpty()) {
            sb.append("\n\n").append(recap)
        }
        val facts = o.optJSONArray("facts")
        if (facts != null && facts.length() > 0) {
            val lines = ArrayList<String>(MAX_FACTS)
            var i = facts.length() - 1
            while (i >= 0 && lines.size < MAX_FACTS) {
                val rec = facts.optJSONObject(i)
                if (rec != null) {
                    val k = rec.optString("key", "")
                    if (k.isNotEmpty()) {
                        val v = rec.opt("value")
                        val vs = if (v == null || v == JSONObject.NULL) "" else v.toString()
                        val flat = vs.replace("\r", " ").replace("\n", " ")
                        lines.add("$k = ${if (flat.length > 240) flat.substring(0, 240) + "…" else flat}")
                    }
                }
                i--
            }
            if (lines.isNotEmpty()) {
                sb.append("\n\nRemembered (newest first):")
                for (l in lines) sb.append("\n- ").append(l)
            }
        }
        val notes = o.optJSONArray("notes")
        if (notes != null && notes.length() > 0) {
            val lines = ArrayList<String>(MAX_NOTES)
            for (i in 0 until notes.length()) {
                if (lines.size >= MAX_NOTES) break
                val n = notes.optJSONObject(i) ?: continue
                val title = n.optString("title", "").trim()
                if (title.isEmpty()) continue
                val url = n.optString("url", "")
                lines.add(if (url.isEmpty()) title else "$title ($url)")
            }
            if (lines.isNotEmpty()) {
                sb.append("\n\nSaved notes:")
                for (l in lines) sb.append("\n- ").append(l)
            }
        }
        val open = o.optJSONArray("openItems")
        if (open != null && open.length() > 0) {
            val lines = ArrayList<String>(MAX_OPEN)
            for (i in 0 until open.length()) {
                if (lines.size >= MAX_OPEN) break
                val t = open.optString(i, "").trim()
                if (t.isNotEmpty()) lines.add(t)
            }
            if (lines.isNotEmpty()) {
                sb.append("\n\nStill open from last session:")
                for (l in lines) sb.append("\n- ").append(l)
            }
        }
        if (sb.length > MAX_BLOCK_CHARS) {
            return sb.substring(0, MAX_BLOCK_CHARS) + "\n…[shared memory trimmed]"
        }
        // A digest that produced only the lead line and nothing else
        // carries no value: drop it rather than claim a memory that
        // has no content.
        return if (sb.indexOf('\n') < 0) "" else sb.toString()
    }

    /** Write a digest straight into the app's private files dir — used
     *  by the link when it receives one over the socket, permission-free. */
    fun writeLocal(ctx: Context, json: String): Boolean {
        return try {
            val f = File(ctx.filesDir, "brain/memory.json")
            f.parentFile?.mkdirs()
            f.writeText(json, Charsets.UTF_8)
            cachedStamp = -1L
            true
        } catch (e: Exception) {
            false
        }
    }

    /**
     * Write a digest received over the link without needing a Context:
     * the PC's canonical target first, then this app's external files
     * dir (the package name is fixed for this build). Returns the path
     * written, or "" when neither is writable.
     */
    fun writeAnywhere(json: String): String {
        val targets = arrayOf(
            "/sdcard/Nova/brain/memory.json",
            "/sdcard/Android/data/com.nova.agent/files/brain/memory.json"
        )
        for (t in targets) {
            try {
                val f = File(t)
                f.parentFile?.mkdirs()
                f.writeText(json, Charsets.UTF_8)
                cachedStamp = -1L
                return t
            } catch (e: Exception) { }
        }
        return ""
    }
}
