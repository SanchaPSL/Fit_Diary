package com.fittrack.app;

import android.content.*;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

public class RestBridge {
    private final Context c;
    public RestBridge(Context c) { this.c = c; }

    @JavascriptInterface public void start(int sec) {
        Intent i = new Intent(c, RestService.class).setAction("start").putExtra("sec", sec);
        if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i);
    }
    @JavascriptInterface public void cancel() { c.stopService(new Intent(c, RestService.class)); }
    @JavascriptInterface public String takeDone() {
        SharedPreferences p = c.getSharedPreferences("rest_done", Context.MODE_PRIVATE);
        String json = new org.json.JSONObject(p.getAll()).toString();
        p.edit().clear().apply();
        return json;
    }
    @JavascriptInterface public boolean overlayAllowed() { return Settings.canDrawOverlays(c); }
    @JavascriptInterface public void askOverlay() {
        c.startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                Uri.parse("package:" + c.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
