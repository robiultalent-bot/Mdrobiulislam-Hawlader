package PKG_PLACEHOLDER

import android.Manifest
import android.app.Activity
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.util.Base64
import com.googlecode.tesseract.android.TessBaseAPI //BN1
import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.objectdetector.ObjectDetector
import com.google.mlkit.vision.barcode.BarcodeScanning
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.face.FaceDetection
import com.google.mlkit.vision.face.FaceDetectorOptions
import com.google.mlkit.vision.label.ImageLabeling
import com.google.mlkit.vision.label.defaults.ImageLabelerOptions
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import org.json.JSONArray
import org.json.JSONObject

class Vision(private val act: Activity, private val reply: (String, String) -> Unit) {
    private val recognizer by lazy { TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS) }
    private val barcodes by lazy { BarcodeScanning.getClient() }
    private val labeler by lazy {
        ImageLabeling.getClient(ImageLabelerOptions.Builder().setConfidenceThreshold(0.75f).build())
    }
    //OBJ-BEGIN
    private var objDet: ObjectDetector? = null
    private var objTried = false
    private var objErr = ""

    private fun getObjDet(): ObjectDetector? {
        if (objTried) return objDet
        objTried = true
        try {
            val base = BaseOptions.builder().setModelAssetPath("efficientdet_lite0.tflite").build()
            val opts = ObjectDetector.ObjectDetectorOptions.builder()
                .setBaseOptions(base)
                .setRunningMode(RunningMode.IMAGE)
                .setScoreThreshold(0.5f)
                .setMaxResults(10)
                .build()
            objDet = ObjectDetector.createFromOptions(act, opts)
        } catch (e: Throwable) {
            objDet = null
            objErr = e.javaClass.simpleName + ": " + (e.message ?: "")
        }
        return objDet
    }
    //OBJ-END

    //BN-BEGIN
    private var tess: TessBaseAPI? = null
    private var tessTried = false
    private var tessErr = ""

    private fun getTess(): TessBaseAPI? {
        if (tessTried) return tess
        tessTried = true
        try {
            val dir = java.io.File(act.filesDir, "tessdata")
            dir.mkdirs()
            val f = java.io.File(dir, "ben.traineddata")
            if (!f.exists() || f.length() < 500000) {
                act.assets.open("tessdata/ben.traineddata").use { i -> f.outputStream().use { o -> i.copyTo(o) } }
            }
            val api = TessBaseAPI()
            if (!api.init(act.filesDir.absolutePath, "ben")) {
                tessErr = "init failed"
                api.recycle()
                return null
            }
            api.setPageSegMode(TessBaseAPI.PageSegMode.PSM_AUTO)
            tess = api
        } catch (e: Throwable) {
            tess = null
            tessErr = e.javaClass.simpleName + ": " + (e.message ?: "")
        }
        return tess
    }
    //BN-END

    private val faceDet by lazy {
        FaceDetection.getClient(
            FaceDetectorOptions.Builder()
                .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_FAST)
                .build()
        )
    }

    fun handle(name: String, args: JSONArray, id: String): Boolean {
        when (name) {
            "camPerm" -> camPerm(args.optBoolean(0, true), id)
            "torch" -> torch(args.optBoolean(0, false), id)
            "lux" -> lux(id)
            "scan" -> scan(args.optString(0, ""), args.optInt(1, 0), id)
            else -> return false
        }
        return true
    }

    private fun camPerm(ask: Boolean, id: String) {
        val ok = Build.VERSION.SDK_INT < 23 ||
            act.checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED
        if (!ok && ask) {
            try {
                act.requestPermissions(arrayOf(Manifest.permission.CAMERA), 77)
            } catch (e: Exception) {
            }
        }
        reply(id, if (ok) "true" else "false")
    }

    private fun torch(on: Boolean, id: String) {
        try {
            val cm = act.getSystemService(Context.CAMERA_SERVICE) as CameraManager
            var cid: String? = null
            for (c in cm.cameraIdList) {
                val ch = cm.getCameraCharacteristics(c)
                val flash = ch.get(CameraCharacteristics.FLASH_INFO_AVAILABLE)
                val facing = ch.get(CameraCharacteristics.LENS_FACING)
                if (flash == true && facing == CameraCharacteristics.LENS_FACING_BACK) {
                    cid = c
                    break
                }
            }
            if (cid == null) {
                reply(id, "false")
                return
            }
            cm.setTorchMode(cid, on)
            reply(id, "true")
        } catch (e: Exception) {
            reply(id, "false")
        }
    }

    private fun lux(id: String) {
        val sm = act.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val s = sm.getDefaultSensor(Sensor.TYPE_LIGHT)
        if (s == null) {
            reply(id, "-1")
            return
        }
        var done = false
        val l = object : SensorEventListener {
            override fun onSensorChanged(e: SensorEvent) {
                if (done) return
                done = true
                sm.unregisterListener(this)
                reply(id, e.values[0].toString())
            }

            override fun onAccuracyChanged(s: Sensor?, a: Int) {}
        }
        sm.registerListener(l, s, SensorManager.SENSOR_DELAY_NORMAL)
        Handler(Looper.getMainLooper()).postDelayed({
            if (!done) {
                done = true
                sm.unregisterListener(l)
                reply(id, "-1")
            }
        }, 1500)
    }

    private fun decode(b64: String): Bitmap? {
        return try {
            val b = Base64.decode(b64, Base64.DEFAULT)
            BitmapFactory.decodeByteArray(b, 0, b.size)
        } catch (e: Exception) {
            null
        }
    }

    private fun scan(b64: String, mask: Int, id: String) {
        val bmp = decode(b64)
        if (bmp == null || mask == 0) {
            reply(id, "{}")
            return
        }
        val out = JSONObject()
        var sent = false
        val send = {
            if (!sent) {
                sent = true
                reply(id, out.toString())
            }
        }
        Handler(Looper.getMainLooper()).postDelayed({
            if (!sent) {
                try { out.put("err", "timeout") } catch (e: Throwable) {}
                send()
            }
        }, 9000)
        try {
            scanInner(bmp, mask, out, send)
        } catch (e: Throwable) {
            try { out.put("err", e.javaClass.simpleName + ": " + (e.message ?: "")) } catch (x: Throwable) {}
            send()
        }
    }

    private fun scanInner(bmp: Bitmap, mask: Int, out: JSONObject, send: () -> Unit) {
        val img = InputImage.fromBitmap(bmp, 0)
        var left = 0
        if (mask and 1 != 0) left++
        if (mask and 2 != 0) left++
        if (mask and 8 != 0) left++
        if (mask and 16 != 0) left++
        if (mask and 32 != 0) left++ //OBJ1
        if (mask and 64 != 0) left++ //BN1
        val finish = {
            left--
            if (left <= 0) send()
        }
        if (mask and 1 != 0) {
            recognizer.process(img)
                .addOnSuccessListener { t ->
                    val arr = JSONArray()
                    val lines = JSONArray()
                    for (b in t.textBlocks) {
                        for (l in b.lines) {
                            lines.put(l.text)
                            for (el in l.elements) {
                                val r = el.boundingBox
                                arr.put(JSONObject().put("t", el.text).put("h", if (r != null) r.height() else 0))
                            }
                        }
                    }
                    out.put("items", arr)
                    out.put("lines", lines)
                    finish()
                }
                .addOnFailureListener { finish() }
        }
        if (mask and 2 != 0) {
            val w = bmp.width.toDouble()
            val h = bmp.height.toDouble()
            faceDet.process(img)
                .addOnSuccessListener { list ->
                    val arr = JSONArray()
                    for (f in list) {
                        val r = f.boundingBox
                        arr.put(
                            JSONObject()
                                .put("x", r.centerX() / w)
                                .put("y", r.centerY() / h)
                                .put("w", r.width() / w)
                        )
                    }
                    out.put("faces", arr)
                    finish()
                }
                .addOnFailureListener { finish() }
        }
        if (mask and 8 != 0) {
            barcodes.process(img)
                .addOnSuccessListener { list ->
                    val arr = JSONArray()
                    for (b in list) {
                        val v = b.rawValue
                        if (v != null) arr.put(v)
                    }
                    out.put("codes", arr)
                    finish()
                }
                .addOnFailureListener { finish() }
        }
        //OBJ-BEGIN
        if (mask and 32 != 0) {
            Thread {
                val arr = JSONArray()
                try {
                    val dd = getObjDet()
                    if (dd != null) {
                        val res = dd.detect(BitmapImageBuilder(bmp).build())
                        val bw = bmp.width.toDouble()
                        val bh = bmp.height.toDouble()
                        for (d in res.detections()) {
                            val cats = d.categories()
                            if (cats.isEmpty()) continue
                            val r = d.boundingBox()
                            arr.put(
                                JSONObject()
                                    .put("n", cats[0].categoryName())
                                    .put("c", cats[0].score().toDouble())
                                    .put("x", r.centerX().toDouble() / bw)
                                    .put("w", r.width().toDouble() / bw)
                                    .put("h", r.height().toDouble() / bh)
                            )
                        }
                    }
                } catch (e: Throwable) {
                    objErr = e.javaClass.simpleName + ": " + (e.message ?: "")
                }
                act.runOnUiThread {
                    if (objErr.isNotEmpty()) out.put("objErr", objErr.take(160))
                    out.put("objs", arr)
                    finish()
                }
            }.start()
        }
        //OBJ-END
        //BN-BEGIN
        if (mask and 64 != 0) {
            Thread {
                var txt = ""
                var conf = 0
                try {
                    synchronized(this@Vision) {
                        val t = getTess()
                        if (t != null) {
                            t.setImage(bmp)
                            txt = t.getUTF8Text() ?: ""
                            conf = t.meanConfidence()
                            t.clear()
                        }
                    }
                } catch (e: Throwable) {
                    tessErr = e.javaClass.simpleName + ": " + (e.message ?: "")
                }
                act.runOnUiThread {
                    if (tessErr.isNotEmpty()) out.put("bnErr", tessErr.take(120))
                    out.put("bn", txt)
                    out.put("bnc", conf)
                    finish()
                }
            }.start()
        }
        //BN-END
        if (mask and 16 != 0) {
            val zones = JSONObject()
            val keys = arrayOf("L", "C", "R")
            val cw = bmp.width / 3
            var zl = 3
            for (i in 0..2) {
                var crop: Bitmap? = null
                try {
                    crop = Bitmap.createBitmap(bmp, i * cw, 0, cw, bmp.height)
                } catch (e: Exception) {
                }
                if (crop == null) {
                    zl--
                    if (zl == 0) {
                        out.put("scene", zones)
                        finish()
                    }
                    continue
                }
                labeler.process(InputImage.fromBitmap(crop, 0))
                    .addOnSuccessListener { list ->
                        val arr = JSONArray()
                        for (l in list) {
                            arr.put(JSONObject().put("t", l.text).put("c", l.confidence.toDouble()))
                        }
                        zones.put(keys[i], arr)
                        zl--
                        if (zl == 0) {
                            out.put("scene", zones)
                            finish()
                        }
                    }
                    .addOnFailureListener {
                        zl--
                        if (zl == 0) {
                            out.put("scene", zones)
                            finish()
                        }
                    }
            }
        }
    }
}
