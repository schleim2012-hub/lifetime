package de.schleim.lifetime;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.InputDevice;
import android.view.InputEvent;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
  WebView web;
  final PadNative pad = new PadNative();

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(true);
    s.setAllowFileAccessFromFileURLs(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setMediaPlaybackRequiresUserGesture(false);
    web.setWebViewClient(new WebViewClient());
    web.setFocusable(true);
    web.setFocusableInTouchMode(true);
    web.addJavascriptInterface(pad, "LifetimePad");
    setContentView(web);
    web.requestFocus();
    hideBars();
    if (b != null) web.restoreState(b); else web.loadUrl("file:///android_asset/www/index.html");
  }
  void hideBars() {
    web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) { hideBars(); web.requestFocus(); } }
  @Override protected void onPause() { super.onPause(); web.evaluateJavascript("window.saveGame&&saveGame(true)", null); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); web.requestFocus(); }
  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.goBack&&window.goBack()", new android.webkit.ValueCallback<String>() { public void onReceiveValue(String v) { if (!"true".equals(v)) finish(); } });
  }

  static boolean isPad(InputEvent e) {
    InputDevice d = e.getDevice();
    if (d == null) {
      int s = e.getSource();
      return (s & (InputDevice.SOURCE_GAMEPAD | InputDevice.SOURCE_JOYSTICK)) != 0;
    }
    int s = d.getSources();
    if ((s & (InputDevice.SOURCE_GAMEPAD | InputDevice.SOURCE_JOYSTICK)) == 0) return false;
    String n = d.getName();
    return n == null || !n.toLowerCase().contains("virtual");
  }

  @Override public boolean dispatchKeyEvent(KeyEvent e) {
    if (isPad(e) && e.getKeyCode() != KeyEvent.KEYCODE_BACK && e.getKeyCode() != KeyEvent.KEYCODE_VOLUME_UP && e.getKeyCode() != KeyEvent.KEYCODE_VOLUME_DOWN) {
      pad.onKey(e);
      return true;
    }
    return super.dispatchKeyEvent(e);
  }
  @Override public boolean dispatchGenericMotionEvent(MotionEvent e) {
    if (isPad(e) && (e.getActionMasked() == MotionEvent.ACTION_MOVE || e.getActionMasked() == MotionEvent.ACTION_HOVER_MOVE)) {
      pad.onMotion(e);
      return true;
    }
    return super.dispatchGenericMotionEvent(e);
  }

  public static class PadNative {
    volatile float lx, ly, rx, ry, l2, r2, hx, hy, axLt, axRt, axBr, axGs;
    volatile int buttons;
    volatile long last;
    volatile String name = "";
    final Object lock = new Object();

    static final int[] MAP = {
      KeyEvent.KEYCODE_BUTTON_A,      // 0 Cross / A
      KeyEvent.KEYCODE_BUTTON_B,      // 1 Circle / B
      KeyEvent.KEYCODE_BUTTON_X,      // 2 Square / X
      KeyEvent.KEYCODE_BUTTON_Y,      // 3 Triangle / Y
      KeyEvent.KEYCODE_BUTTON_L1,     // 4
      KeyEvent.KEYCODE_BUTTON_R1,     // 5
      KeyEvent.KEYCODE_BUTTON_L2,     // 6
      KeyEvent.KEYCODE_BUTTON_R2,     // 7
      KeyEvent.KEYCODE_BUTTON_SELECT, // 8 Share
      KeyEvent.KEYCODE_BUTTON_START,  // 9 Options
      KeyEvent.KEYCODE_BUTTON_THUMBL, // 10
      KeyEvent.KEYCODE_BUTTON_THUMBR, // 11
      KeyEvent.KEYCODE_DPAD_UP,       // 12
      KeyEvent.KEYCODE_DPAD_DOWN,     // 13
      KeyEvent.KEYCODE_DPAD_LEFT,     // 14
      KeyEvent.KEYCODE_DPAD_RIGHT,    // 15
      KeyEvent.KEYCODE_BUTTON_MODE,   // 16 PS
      KeyEvent.KEYCODE_BUTTON_1       // 17 Touchpad-Klick (oft)
    };

    int bitOf(int code) {
      if (code == KeyEvent.KEYCODE_DPAD_CENTER) return 0; // wie Kreuz
      if (code == KeyEvent.KEYCODE_MENU) return 9;
      if (code == 188 /* BUTTON_1 */) return 17;
      for (int i = 0; i < MAP.length; i++) if (MAP[i] == code) return i;
      return -1;
    }

    void onKey(KeyEvent e) {
      synchronized (lock) {
        remember(e.getDevice());
        int bit = bitOf(e.getKeyCode());
        if (bit >= 0) {
          if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) buttons |= (1 << bit);
          else if (e.getAction() == KeyEvent.ACTION_UP) buttons &= ~(1 << bit);
        }
        last = System.currentTimeMillis();
      }
    }

    void onMotion(MotionEvent e) {
      synchronized (lock) {
        remember(e.getDevice());
        lx = e.getAxisValue(MotionEvent.AXIS_X);
        ly = e.getAxisValue(MotionEvent.AXIS_Y);
        // Rohachsen: JS entscheidet, was rechter Stick und was Trigger ist
        rx = e.getAxisValue(MotionEvent.AXIS_Z);
        ry = e.getAxisValue(MotionEvent.AXIS_RZ);
        l2 = e.getAxisValue(MotionEvent.AXIS_RX);
        r2 = e.getAxisValue(MotionEvent.AXIS_RY);
        hx = e.getAxisValue(MotionEvent.AXIS_HAT_X);
        hy = e.getAxisValue(MotionEvent.AXIS_HAT_Y);
        // LTRIGGER/RTRIGGER/BRAKE/GAS werden in poll() extra mitgeschickt (über die gleichen Felder plus a[])
        axLt = e.getAxisValue(MotionEvent.AXIS_LTRIGGER);
        axRt = e.getAxisValue(MotionEvent.AXIS_RTRIGGER);
        axBr = e.getAxisValue(MotionEvent.AXIS_BRAKE);
        axGs = e.getAxisValue(MotionEvent.AXIS_GAS);
        last = System.currentTimeMillis();
      }
    }

    void remember(InputDevice d) {
      if (d == null) return;
      String n = d.getName();
      if (n != null && n.length() > 0) name = n;
    }

    boolean devicePresent() {
      int[] ids = InputDevice.getDeviceIds();
      for (int id : ids) {
        InputDevice d = InputDevice.getDevice(id);
        if (d == null) continue;
        int s = d.getSources();
        if ((s & (InputDevice.SOURCE_GAMEPAD | InputDevice.SOURCE_JOYSTICK)) == 0) continue;
        String n = d.getName();
        if (n != null && n.toLowerCase().contains("virtual")) continue;
        if (name == null || name.length() == 0) name = n;
        return true;
      }
      return false;
    }

    @JavascriptInterface public String poll() {
      synchronized (lock) {
        boolean on = devicePresent() || (System.currentTimeMillis() - last < 8000 && last > 0);
        String n = name == null ? "" : name.replace("\\", "\\\\").replace("\"", "\\\"");
        return "{\"on\":" + (on ? "true" : "false")
          + ",\"a\":[" + fz(lx)+","+fz(ly)+","+fz(rx)+","+fz(ry)+","+fz(l2)+","+fz(r2)+","+fz(axLt)+","+fz(axRt)+","+fz(hx)+","+fz(hy)+","+fz(axBr)+","+fz(axGs)+"]"
          + ",\"b\":" + (buttons & 0x3ffff) + ",\"name\":\"" + n + "\"}";
      }
    }
    @JavascriptInterface public boolean connected() { return devicePresent() || (System.currentTimeMillis() - last < 8000 && last > 0); }

    static String fz(float v) {
      if (v > -0.01f && v < 0.01f) return "0";
      return String.format(java.util.Locale.US, "%.3f", v);
    }
  }
}
