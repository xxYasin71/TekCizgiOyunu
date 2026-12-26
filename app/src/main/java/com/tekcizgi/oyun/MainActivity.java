package com.tekcizgi.oyun;

import android.annotation.SuppressLint;
import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.Display;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private WebView webView;
    private Vibrator vibrator;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        applyDisplayMode(false);

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.setBackgroundColor(0xFF11131B);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.addJavascriptInterface(new HapticBridge(), "AndroidHaptic");
        webView.addJavascriptInterface(new DisplayBridge(), "AndroidDisplay");

        webView.loadUrl("file:///android_asset/index.html");
    }

    private class HapticBridge {
        @JavascriptInterface
        public void tick(int ms, int amp) {
            if (vibrator == null || !vibrator.hasVibrator()) return;
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    int safeAmp = Math.max(1, Math.min(255, amp));
                    vibrator.vibrate(VibrationEffect.createOneShot(ms, safeAmp));
                } else {
                    vibrator.vibrate(ms);
                }
            } catch (Exception ignored) {}
        }
    }

    private class DisplayBridge {
        @JavascriptInterface
        public void setLowPower(boolean lowPower) {
            runOnUiThread(() -> applyDisplayMode(lowPower));
        }
    }

    private void applyDisplayMode(boolean lowPower) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
        try {
            Window window = getWindow();
            Display display = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R)
                    ? getDisplay() : window.getWindowManager().getDefaultDisplay();
            if (display == null) return;
            Display.Mode[] modes = display.getSupportedModes();
            if (modes == null || modes.length == 0) return;
            Display.Mode selected = modes[0];
            for (Display.Mode mode : modes) {
                if (lowPower) {
                    if (Math.abs(mode.getRefreshRate() - 60f) < Math.abs(selected.getRefreshRate() - 60f)) selected = mode;
                } else if (mode.getRefreshRate() > selected.getRefreshRate()) {
                    selected = mode;
                }
            }
            WindowManager.LayoutParams params = window.getAttributes();
            params.preferredDisplayModeId = selected.getModeId();
            window.setAttributes(params);
        } catch (Exception ignored) { }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.evaluateJavascript("window.zpPaused=true", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.evaluateJavascript("window.zpPaused=false", null);
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript(
                "(!document.querySelector('.modal-bg.open') && !document.getElementById('homeScreen').classList.contains('hidden')).toString()",
                value -> {
                    if ("true".equals(value)) {
                        finish();
                    } else {
                        webView.evaluateJavascript(
                                "window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));",
                                null
                        );
                    }
                }
        );
    }
}
