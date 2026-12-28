package com.fittrack.app;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.widget.TextView;

/** Таймер отдыха: уведомление на экране блокировки и плашка поверх других приложений. */
public class RestService extends Service {
    private final Handler h = new Handler(Looper.getMainLooper());
    private long end;
    private int sec = 90, set = 1;
    private TextView bubble;
    private PowerManager.WakeLock lock;

    private final Runnable tick = new Runnable() {
        public void run() {
            long left = (end - System.currentTimeMillis() + 999) / 1000;
            if (left <= 0) { finishRest(); return; }
            if (bubble != null) bubble.setText(String.format("%d:%02d", left / 60, left % 60));
            h.postDelayed(this, 500);
        }
    };

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public int onStartCommand(Intent i, int flags, int id) {
        String a = i == null || i.getAction() == null ? "stop" : i.getAction();
        if (a.equals("stop")) { stopSelf(); return START_NOT_STICKY; }
        if (a.equals("start")) { sec = i.getIntExtra("sec", 90); set = 1; end = System.currentTimeMillis() + sec * 1000L; }
        if (a.equals("done") && end == 0) { sec = i.getIntExtra("sec", 90); set = i.getIntExtra("set", 1); }
        if (a.equals("start") || a.equals("done")) ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).cancel(72);
        if (a.equals("more")) end += 30000;
        if (a.equals("done")) { record(); set++; end = System.currentTimeMillis() + sec * 1000L; }
        channels();
        Notification n = build("rest", "Отдых · подход " + set)
                .setWhen(end).setUsesChronometer(true).setChronometerCountDown(true)
                .setOngoing(true).setOnlyAlertOnce(true)
                .addAction(action("Подход сделан", "done", 1))
                .addAction(action("+30 с", "more", 2))
                .addAction(action("Стоп", "stop", 3)).build();
        if (Build.VERSION.SDK_INT >= 34) startForeground(71, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        else startForeground(71, n);
        if (lock != null && lock.isHeld()) lock.release();
        lock = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "fitdiary:rest");
        lock.acquire(end - System.currentTimeMillis() + 5000);
        showBubble();
        h.removeCallbacks(tick);
        h.post(tick);
        return START_NOT_STICKY;
    }

    private void record() {
        SharedPreferences p = getSharedPreferences("rest_done", MODE_PRIVATE);
        String day = new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(new java.util.Date());
        p.edit().putInt(day, p.getInt(day, 0) + 1).apply();
    }

    private void channels() {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager m = getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("rest", "Таймер отдыха", NotificationManager.IMPORTANCE_LOW));
        NotificationChannel c = new NotificationChannel("rest_end", "Конец отдыха", NotificationManager.IMPORTANCE_HIGH);
        c.enableVibration(true);
        m.createNotificationChannel(c);
    }

    private Notification.Builder build(String channel, String title) {
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, channel) : new Notification.Builder(this);
        PendingIntent open = PendingIntent.getActivity(this, 0,
                getPackageManager().getLaunchIntentForPackage(getPackageName()), PendingIntent.FLAG_IMMUTABLE);
        return b.setSmallIcon(android.R.drawable.ic_lock_idle_alarm).setContentTitle(title)
                .setContentIntent(open).setVisibility(Notification.VISIBILITY_PUBLIC);
    }

    private Notification.Action action(String title, String name, int code) {
        PendingIntent p = PendingIntent.getService(this, code, new Intent(this, RestService.class).setAction(name),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(0, title, p).build();
    }

    private void finishRest() {
        if (Build.VERSION.SDK_INT >= 26)
            getSystemService(NotificationManager.class).notify(72, build("rest_end", "Отдых окончен").setAutoCancel(true).addAction(nextSet()).build());
        stopSelf();
    }

    private Notification.Action nextSet() {
        Intent i = new Intent(this, RestService.class).setAction("done").putExtra("sec", sec).putExtra("set", set);
        PendingIntent p = PendingIntent.getForegroundService(this, 4, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(0, "Подход сделан", p).build();
    }

    private void showBubble() {
        if (bubble != null || !Settings.canDrawOverlays(this)) return;
        final TextView v = new TextView(this);
        v.setTextColor(0xFF140F0F); v.setTextSize(20); v.setPadding(40, 24, 40, 24);
        GradientDrawable bg = new GradientDrawable(); bg.setColor(0xFFD8AB55); bg.setCornerRadius(80); v.setBackground(bg);
        final WindowManager wm = (WindowManager) getSystemService(WINDOW_SERVICE);
        final WindowManager.LayoutParams p = new WindowManager.LayoutParams(-2, -2,
                Build.VERSION.SDK_INT >= 26 ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY : WindowManager.LayoutParams.TYPE_PHONE,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE, PixelFormat.TRANSLUCENT);
        p.gravity = Gravity.TOP | Gravity.START; p.x = 40; p.y = 200;
        v.setOnTouchListener(new View.OnTouchListener() {
            float dx, dy;
            public boolean onTouch(View x, MotionEvent e) {
                if (e.getAction() == MotionEvent.ACTION_DOWN) { dx = e.getRawX() - p.x; dy = e.getRawY() - p.y; }
                if (e.getAction() == MotionEvent.ACTION_MOVE) { p.x = (int) (e.getRawX() - dx); p.y = (int) (e.getRawY() - dy); wm.updateViewLayout(v, p); }
                return true;
            }
        });
        wm.addView(v, p);
        bubble = v;
    }

    @Override public void onDestroy() {
        h.removeCallbacks(tick);
        if (bubble != null) ((WindowManager) getSystemService(WINDOW_SERVICE)).removeView(bubble);
        if (lock != null && lock.isHeld()) lock.release();
        super.onDestroy();
    }
}
