package io.github.duythanhwhsg.tiemocam;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.IOException;

/** Mở Tiệm Ổ Cắm trong app. Có mạng thì lấy bản mới nhất, mất mạng thì dùng bản kèm trong app. */
public class Trang extends Activity {
    static final String GOC = "https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/";
    WebView w;

    boolean coMang() {
        ConnectivityManager c = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
        NetworkInfo n = c.getActiveNetworkInfo();
        return n != null && n.isConnected();
    }

    static String duongDan(Uri u) {
        String s = u.buildUpon().clearQuery().fragment(null).build().toString();
        if (!s.startsWith(GOC)) return null;
        String p = Uri.decode(s.substring(GOC.length()));
        return p.isEmpty() ? "index.html" : p;
    }

    WebResourceResponse banKem(Uri u) {
        String p = duongDan(u);
        if (p == null || p.contains("..")) return null;
        String m = p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".webp") ? "image/webp" : p.endsWith(".png") ? "image/png" : p.endsWith(".jpg") ? "image/jpeg" : p.endsWith(".css") ? "text/css" : p.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream";
        try {
            return new WebResourceResponse(m, "utf-8", getAssets().open("web/" + p));
        } catch (IOException e) {
            return null;
        }
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        w = new WebView(this);
        w.setBackgroundColor(0);
        final FrameLayout f = new FrameLayout(this);
        f.addView(w, new FrameLayout.LayoutParams(-1, -1));
        f.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            public WindowInsets onApplyWindowInsets(View v, WindowInsets i) {
                v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
                return i.consumeSystemWindowInsets();
            }
        });
        setContentView(f);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " TiemOCamApp/1");
        w.setWebViewClient(new WebViewClient() {
            // Có từ Android 7, android.jar dùng để biên dịch cũ hơn nên không ghi @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
                return moNgoai(q.getUrl());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
                return "GET".equals(q.getMethod()) && !coMang() ? banKem(q.getUrl()) : null;
            }
        });
        if (b == null || w.restoreState(b) == null) w.loadUrl(GOC);
    }

    /** Link ra ngoài trang chính: mở bằng Zalo, TikTok, trình duyệt, điện thoại… */
    boolean moNgoai(Uri u) {
        if ("index.html".equals(duongDan(u))) return false;
        String k = u.getScheme();
        if ("https".equals(k) || "http".equals(k) || "tel".equals(k) || "mailto".equals(k)) {
            try {
                startActivity(new Intent("tel".equals(k) ? Intent.ACTION_DIAL : "mailto".equals(k) ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, u));
            } catch (Exception e) {
                android.widget.Toast.makeText(this, "Máy chưa có ứng dụng để mở link này", android.widget.Toast.LENGTH_LONG).show();
            }
        }
        return true;
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
    }

    @Override
    protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        w.saveState(b);
    }

    @Override
    protected void onPause() { super.onPause(); w.onPause(); }

    @Override
    protected void onResume() { super.onResume(); w.onResume(); }

    @Override
    protected void onDestroy() { w.destroy(); super.onDestroy(); }

    @Override
    public void onBackPressed() {
        if (w.canGoBack()) w.goBack(); else super.onBackPressed();
    }
}
