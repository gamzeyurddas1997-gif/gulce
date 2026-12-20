package com.gulce.takvim

import android.Manifest
import android.annotation.SuppressLint
import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.google.ads.mediation.admob.AdMobAdapter
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var bannerContainer: FrameLayout
    private var adView: AdView? = null
    private var interstitialAd: InterstitialAd? = null
    private var lastInterstitialShownAt: Long = System.currentTimeMillis()
    private val minInterstitialIntervalMs: Long = 3L * 60L * 1000L // En az 3 dakika aktif kullanım

    private val notificationPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* Kullanıcı tercihine saygı duyulur */ }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        ReminderReceiver.ensureChannel(this)
        bannerContainer = findViewById(R.id.banner_container)
        webView = findViewById(R.id.webview)

        // Google AdMob başlat (tüm reklamlar kişiselleştirilmemiş: npa=1)
        MobileAds.initialize(this) {
            runOnUiThread {
                setupTopBanner()
                loadInterstitial()
            }
        }

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = true
            databaseEnabled = true
        }
        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = WebViewClient()
        webView.addJavascriptInterface(GulceBridge(), "GulceAndroid")
        webView.loadUrl("file:///android_asset/webapp/index.html")
    }

    private fun buildNonPersonalizedAdRequest(): AdRequest {
        val extras = Bundle().apply {
            putString("npa", "1")
        }
        return AdRequest.Builder()
            .addNetworkExtrasBundle(AdMobAdapter::class.java, extras)
            .build()
    }

    private fun setupTopBanner() {
        val banner = AdView(this).apply {
            setAdSize(AdSize.BANNER)
            adUnitId = BuildConfig.ADMOB_BANNER_ID
        }
        bannerContainer.removeAllViews()
        bannerContainer.addView(banner)
        banner.loadAd(buildNonPersonalizedAdRequest())
        adView = banner
    }

    private fun loadInterstitial() {
        InterstitialAd.load(
            this,
            BuildConfig.ADMOB_INTERSTITIAL_ID,
            buildNonPersonalizedAdRequest(),
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) {
                    interstitialAd = ad
                    ad.fullScreenContentCallback = object : FullScreenContentCallback() {
                        override fun onAdDismissedFullScreenContent() {
                            lastInterstitialShownAt = System.currentTimeMillis()
                            interstitialAd = null
                            loadInterstitial()
                        }

                        override fun onAdFailedToShowFullScreenContent(error: AdError) {
                            interstitialAd = null
                            loadInterstitial()
                        }
                    }
                }

                override fun onAdFailedToLoad(error: LoadAdError) {
                    interstitialAd = null
                }
            }
        )
    }

    private fun tryShowInterstitial(forcePreview: Boolean) {
        val elapsed = System.currentTimeMillis() - lastInterstitialShownAt
        if (!forcePreview && elapsed < minInterstitialIntervalMs) return

        val ad = interstitialAd
        if (ad != null) {
            lastInterstitialShownAt = System.currentTimeMillis()
            ad.show(this)
        } else {
            loadInterstitial()
        }
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

    private fun scheduleReminder(
        enabled: Boolean,
        daysBefore: Int,
        timeStr: String,
        discreetMode: Boolean,
        nextISO: String?
    ) {
        val alarmManager = getSystemService(Context.ALARM_SERVICE) as? AlarmManager ?: return
        val cancelIntent = Intent(this, ReminderReceiver::class.java)
        val existingPending = PendingIntent.getBroadcast(
            this,
            2001,
            cancelIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        alarmManager.cancel(existingPending)

        if (!enabled || nextISO.isNullOrBlank()) return

        val parser = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        val predictedDate = parser.parse(nextISO) ?: return
        val parts = timeStr.split(":")
        val hour = parts.getOrNull(0)?.toIntOrNull() ?: 9
        val minute = parts.getOrNull(1)?.toIntOrNull() ?: 0

        val cal = Calendar.getInstance().apply {
            time = predictedDate
            add(Calendar.DAY_OF_YEAR, -daysBefore.coerceAtLeast(1))
            set(Calendar.HOUR_OF_DAY, hour)
            set(Calendar.MINUTE, minute)
            set(Calendar.SECOND, 0)
        }

        if (cal.timeInMillis <= System.currentTimeMillis()) return

        requestNotificationPermissionIfNeeded()

        val message = if (discreetMode) {
            if (daysBefore == 1) "Yarın bir hatırlatman var" else "$daysBefore gün sonra bir hatırlatman var"
        } else {
            if (daysBefore == 1) "Yarın regl döngünün başlaması bekleniyor"
            else "Regl döngünün başlamasına yaklaşık $daysBefore gün kaldı"
        }

        val notifyIntent = Intent(this, ReminderReceiver::class.java).apply {
            putExtra(ReminderReceiver.EXTRA_MESSAGE, message)
        }
        val pendingIntent = PendingIntent.getBroadcast(
            this,
            2001,
            notifyIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        alarmManager.set(AlarmManager.RTC_WAKEUP, cal.timeInMillis, pendingIntent)
    }

    inner class GulceBridge {
        @JavascriptInterface
        fun postMessage(jsonString: String) {
            runOnUiThread {
                try {
                    val obj = JSONObject(jsonString)
                    when (obj.optString("type")) {
                        "sync" -> {
                            val showAds = obj.optBoolean("showAds", true)
                            bannerContainer.visibility = if (showAds) View.VISIBLE else View.GONE
                            scheduleReminder(
                                enabled = obj.optBoolean("reminderEnabled", true),
                                daysBefore = obj.optInt("daysBefore", 1),
                                timeStr = obj.optString("reminderTime", "09:00"),
                                discreetMode = obj.optBoolean("discreetMode", true),
                                nextISO = if (obj.isNull("nextPredictedStart")) null else obj.optString("nextPredictedStart")
                            )
                        }
                        "testNotification" -> {
                            requestNotificationPermissionIfNeeded()
                            ReminderReceiver.showNotification(
                                this@MainActivity,
                                obj.optString("message", "Yarın bir hatırlatman var")
                            )
                        }
                        "showInterstitial" -> tryShowInterstitial(forcePreview = false)
                        "previewInterstitial" -> tryShowInterstitial(forcePreview = true)
                    }
                } catch (_: Exception) {
                }
            }
        }
    }

    override fun onPause() {
        adView?.pause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        adView?.resume()
    }

    override fun onDestroy() {
        adView?.destroy()
        super.onDestroy()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}
