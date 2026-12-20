# Keep JavascriptInterface bridge methods for WebView
-keepattributes JavascriptInterface
-keepclassmembers class com.gulce.takvim.MainActivity$GulceBridge {
    @android.webkit.JavascriptInterface <methods>;
}
