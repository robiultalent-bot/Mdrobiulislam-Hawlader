package PKG_PLACEHOLDER

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.graphics.Color
import android.view.Gravity
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONArray
import org.json.JSONObject
import java.util.Locale
import java.util.concurrent.ConcurrentHashMap

class MainActivity : Activity() {
    private lateinit var web: WebView
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var engineName = ""
    private val pending = ConcurrentHashMap<String, String>()
    private var uttCounter = 0
    private lateinit var ads: AdHelper
    private lateinit var root: FrameLayout
    private var srcPane: LinearLayout? = null
    private var srcWeb: WebView? = null
    private var srcUrl: String = ""

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        ads = AdHelper(this) { cid, json -> resolve(cid, json) }
        ads.init()
        web = WebView(this)
        root = FrameLayout(this)
        root.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(root)
        val s = web.settings
        s.javaScriptEnabled = true
        s.domStorageEnabled = true
        s.allowFileAccess = true
        s.mediaPlaybackRequiresUserGesture = false
        s.setSupportZoom(false)
        web.setBackgroundColor(0xFF0B1020.toInt())
        web.addJavascriptInterface(Bridge(), "AndroidTTS")
        web.webChromeClient = WebChromeClient()
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val u = request?.url ?: return false
                val sc = u.scheme ?: return false
                if (sc == "http" || sc == "https" || sc == "mailto" || sc == "tel") {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, u))
                    } catch (e: Exception) {
                    }
                    return true
                }
                return false
            }
        }
        web.loadUrl("file:///android_asset/index.html")
    }

    inner class Bridge {
        @JavascriptInterface
        fun call(name: String, argsJson: String, id: String) {
            runOnUiThread {
                try {
                    handle(name, JSONArray(argsJson), id)
                } catch (e: Exception) {
                    reject(id, e.toString())
                }
            }
        }
    }

    private fun resolve(id: String, json: String) {
        web.evaluateJavascript("window.__ntResolve('" + id + "',true," + json + ")", null)
    }

    private fun reject(id: String, msg: String) {
        web.evaluateJavascript("window.__ntResolve('" + id + "',false," + JSONObject.quote(msg) + ")", null)
    }

    private fun handle(name: String, args: JSONArray, id: String) {
        when (name) {
            "ttsInit" -> {
                val engine = if (args.isNull(0)) "" else args.optString(0, "")
                ensureTts(engine) { resolve(id, buildInit().toString()) }
            }
            "ttsSpeak" -> {
                val p = args.optJSONObject(0)
                if (p == null) {
                    resolve(id, "true")
                } else {
                    ensureTts("") { speak(p, id) }
                }
            }
            "ttsStop" -> {
                tts?.stop()
                resolve(id, "true")
            }
            "fetchFile" -> {
                val furl = args.optString(0, "")
                val fkey = args.optString(1, "")
                Thread {
                    try {
                        val dir = java.io.File(cacheDir, "mp")
                        dir.mkdirs()
                        val now = System.currentTimeMillis()
                        dir.listFiles()?.forEach { old ->
                            if (now - old.lastModified() > 2L * 24 * 3600 * 1000) old.delete()
                        }
                        val f = java.io.File(dir, fkey.replace(Regex("[^A-Za-z0-9_-]"), "_") + ".wav")
                        if (!f.exists() || f.length() < 5000L) {
                            val conn = java.net.URL(furl).openConnection() as java.net.HttpURLConnection
                            conn.connectTimeout = 20000
                            conn.readTimeout = 60000
                            conn.instanceFollowRedirects = true
                            conn.connect()
                            if (conn.responseCode != 200) throw Exception("http " + conn.responseCode)
                            conn.inputStream.use { ins -> f.outputStream().use { out -> ins.copyTo(out) } }
                            val head = ByteArray(4)
                            f.inputStream().use { it.read(head) }
                            if (String(head) != "RIFF") {
                                f.delete()
                                throw Exception("not wav")
                            }
                        }
                        runOnUiThread { resolve(id, JSONObject.quote("file://" + f.absolutePath)) }
                    } catch (e: Exception) {
                        runOnUiThread { reject(id, e.toString()) }
                    }
                }.start()
            }
            "openSource" -> {
                val u = if (args.isNull(0)) "" else args.optString(0, "")
                val t = if (args.isNull(1)) "" else args.optString(1, "")
                if (u.startsWith("http")) {
                    openSourcePane(u, t)
                    resolve(id, "true")
                } else {
                    resolve(id, "false")
                }
            }
            "adLoad" -> ads.load(if (args.isNull(0)) "" else args.optString(0, ""), id)
            "adShow" -> ads.show(id) {
                try {
                    tts?.stop()
                } catch (e: Exception) {
                }
            }
            else -> reject(id, "unknown handler: " + name)
        }
    }

    private fun ensureTts(engine: String, onReady: () -> Unit) {
        val cur = tts
        if (cur != null && ttsReady && (engine.isEmpty() || engine == engineName)) {
            onReady()
            return
        }
        if (cur != null) {
            try {
                cur.shutdown()
            } catch (e: Exception) {
            }
        }
        ttsReady = false
        val listener = TextToSpeech.OnInitListener { status ->
            runOnUiThread {
                ttsReady = (status == TextToSpeech.SUCCESS)
                if (ttsReady) {
                    tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                        override fun onStart(utteranceId: String?) {}
                        override fun onDone(utteranceId: String?) {
                            utteranceDone(utteranceId)
                        }

                        @Deprecated("Deprecated in Java")
                        override fun onError(utteranceId: String?) {
                            utteranceDone(utteranceId)
                        }

                        override fun onStop(utteranceId: String?, interrupted: Boolean) {
                            utteranceDone(utteranceId)
                        }
                    })
                }
                onReady()
            }
        }
        if (engine.isEmpty()) {
            tts = TextToSpeech(this, listener)
        } else {
            engineName = engine
            tts = TextToSpeech(this, listener, engine)
        }
    }

    private fun utteranceDone(utteranceId: String?) {
        if (utteranceId == null) return
        val cb = pending.remove(utteranceId) ?: return
        runOnUiThread { resolve(cb, "true") }
    }

    private fun buildInit(): JSONObject {
        val o = JSONObject()
        val engines = JSONArray()
        var current = ""
        val t = tts
        if (t != null) {
            try {
                for (e in t.engines) engines.put(e.name)
                current = t.defaultEngine ?: ""
            } catch (e: Exception) {
            }
        }
        val voices = JSONArray()
        if (t != null && ttsReady) {
            try {
                val vs = t.voices
                if (vs != null) {
                    for (v in vs) {
                        val vo = JSONObject()
                        vo.put("name", v.name)
                        vo.put("locale", v.locale.toLanguageTag())
                        vo.put("network_required", if (v.isNetworkConnectionRequired) "1" else "0")
                        voices.put(vo)
                    }
                }
            } catch (e: Exception) {
            }
        }
        o.put("engines", engines)
        o.put("engine", if (engineName.isNotEmpty()) engineName else current)
        o.put("rate", JSONObject().put("normal", 0.5).put("min", 0.05).put("max", 1.0))
        o.put("pitch", JSONObject().put("normal", 1.0))
        o.put("voices", voices)
        return o
    }

    private fun speak(p: JSONObject, id: String) {
        val t = tts
        val text = p.optString("text", "")
        if (t == null || !ttsReady || text.trim().isEmpty()) {
            resolve(id, "true")
            return
        }
        try {
            val lang = p.optString("lang", "bn-BD")
            t.language = Locale.forLanguageTag(lang)
            val vj = p.optJSONObject("voice")
            if (vj != null) {
                val vn = vj.optString("name", "")
                if (vn.isNotEmpty()) {
                    val vs = t.voices
                    if (vs != null) {
                        for (v in vs) {
                            if (v.name == vn) {
                                t.voice = v
                                break
                            }
                        }
                    }
                }
            }
            t.setSpeechRate((p.optDouble("rate", 0.5) * 2.0).toFloat())
            t.setPitch(p.optDouble("pitch", 1.0).toFloat())
            var vol = p.optDouble("volume", 1.0)
            if (vol < 0.0) vol = 0.0
            if (vol > 1.0) vol = 1.0
            val params = Bundle()
            params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, vol.toFloat())
            uttCounter += 1
            val uid = "u" + uttCounter
            pending[uid] = id
            val r = t.speak(text, TextToSpeech.QUEUE_FLUSH, params, uid)
            if (r != TextToSpeech.SUCCESS) {
                pending.remove(uid)
                resolve(id, "true")
            }
        } catch (e: Exception) {
            resolve(id, "true")
        }
    }

    @Deprecated("Deprecated in Java")
    private fun closeSourcePane() {
        val p = srcPane ?: return
        srcWeb?.let {
            it.stopLoading()
            it.loadUrl("about:blank")
            it.destroy()
        }
        root.removeView(p)
        srcPane = null
        srcWeb = null
    }

    private fun openSourcePane(url: String, title: String) {
        closeSourcePane()
        srcUrl = url
        val pane = LinearLayout(this)
        pane.orientation = LinearLayout.VERTICAL
        pane.setBackgroundColor(Color.parseColor("#0B1020"))
        val bar = LinearLayout(this)
        bar.orientation = LinearLayout.HORIZONTAL
        bar.gravity = Gravity.CENTER_VERTICAL
        bar.setPadding(12, 12, 12, 12)
        val close = Button(this)
        close.text = "✖ বন্ধ করুন"
        close.contentDescription = "মূল খবর বন্ধ করে অ্যাপে ফিরুন"
        close.setOnClickListener { closeSourcePane() }
        val ext = Button(this)
        ext.text = "ব্রাউজারে খুলুন"
        ext.contentDescription = "এই খবর ব্রাউজারে খুলুন"
        ext.setOnClickListener {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(srcUrl)))
            } catch (e: Exception) {
            }
        }
        val tv = TextView(this)
        tv.text = title
        tv.setTextColor(Color.WHITE)
        tv.textSize = 14f
        tv.maxLines = 2
        tv.setPadding(12, 0, 12, 0)
        bar.addView(close)
        bar.addView(tv, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
        bar.addView(ext)
        val w = WebView(this)
        w.settings.javaScriptEnabled = true
        w.settings.domStorageEnabled = true
        w.webChromeClient = WebChromeClient()
        w.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val sc = request?.url?.scheme ?: return false
                return !(sc == "http" || sc == "https")
            }
        }
        pane.addView(bar, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        pane.addView(w, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        root.addView(pane, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        srcPane = pane
        srcWeb = w
        w.loadUrl(url)
        close.requestFocus()
    }

    override fun onBackPressed() {
        if (srcPane != null) {
            val w = srcWeb
            if (w != null && w.canGoBack()) w.goBack() else closeSourcePane()
            return
        }
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        try {
            tts?.stop()
            tts?.shutdown()
        } catch (e: Exception) {
        }
        web.destroy()
        super.onDestroy()
    }
}