package com.fittrack.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import ru.fitdiary.app.R;

/** Виджет «Калории за день»: кольцо с остатком и распределение по приёмам пищи. */
public class MealsWidget extends AppWidgetProvider {
    private static final String PREFS = "meals_widget";
    private static final double[] SHARE = {0.30, 0.35, 0.25, 0.10};
    private static final int[] COLORS = {0xFFD8AB55, 0xFFA3252B, 0xFF5F7F8C, 0xFF7A8A4A};

    /** Данные из приложения: {"mealsToday":{date,goal,sums[4]},"theme","style","lang"}. */
    public static void update(Context c, String json) {
        try {
            JSONObject all = new JSONObject(json);
            SharedPreferences.Editor e = c.getSharedPreferences(PREFS, 0).edit();
            JSONObject m = all.optJSONObject("mealsToday");
            if (m != null) e.putString("m", m.toString());
            if (all.has("theme")) e.putString("theme", all.optString("theme"));
            if (all.has("style")) e.putString("style", all.optString("style"));
            if (all.has("lang")) e.putString("lang", all.optString("lang"));
            e.apply();
            AppWidgetManager am = AppWidgetManager.getInstance(c);
            draw(c, am, am.getAppWidgetIds(new ComponentName(c, MealsWidget.class)));
        } catch (Exception ignored) { }
    }

    /** Предложить поставить виджет на рабочий стол (Android 8+). */
    public static void pin(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        AppWidgetManager am = AppWidgetManager.getInstance(c);
        if (am.isRequestPinAppWidgetSupported())
            am.requestPinAppWidget(new ComponentName(c, MealsWidget.class), null, null);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager am, int[] ids) { draw(c, am, ids); }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager am, int id, Bundle options) {
        draw(c, am, new int[]{id});
    }

    private static void draw(Context c, AppWidgetManager am, int[] ids) {
        for (int id : ids) {
            Bundle o = am.getAppWidgetOptions(id);
            int w = o == null ? 0 : o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
            int h = o == null ? 0 : o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0);
            if (w <= 0) w = 250;
            if (h <= 0) h = 180;
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_meals);
            render(c, v, Math.max(160, Math.min(w, 420)), Math.max(100, Math.min(h, 420)));
            Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
            if (open != null)
                v.setOnClickPendingIntent(R.id.mw_root, PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE));
            am.updateAppWidget(id, v);
        }
    }

    /** Картинка виджета. Все размеры внутри заданы в dp. */
    private static void render(Context c, RemoteViews v, int w, int h) {
        SharedPreferences sp = c.getSharedPreferences(PREFS, 0);
        boolean en = "en".equals(sp.getString("lang", "ru"));
        // тот же стиль, что у остальных виджетов: тёмный фон и двойная золотая рамка
        int bg = 0xFF171010, ink = 0xFFEFE7D6, accent = 0xFFD8AB55, track = 0x26EFE7D6;

        JSONObject m = new JSONObject();
        try { m = new JSONObject(sp.getString("m", "{}")); } catch (Exception ignored) { }
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        JSONArray sums = today.equals(m.optString("date")) ? m.optJSONArray("sums") : null;
        long goal = Math.round(m.optDouble("goal", 0)), total = 0;
        long[] eaten = new long[4];
        for (int i = 0; i < 4; i++) {
            eaten[i] = sums == null ? 0 : Math.round(sums.optDouble(i, 0));
            total += eaten[i];
        }
        String[] names = en ? new String[]{"Breakfast", "Lunch", "Dinner", "Snack"}
                : new String[]{"Завтрак", "Обед", "Ужин", "Перекус"};
        String kcal = en ? "kcal" : "ккал";
        boolean over = goal > 0 && total > goal;
        long big = goal <= 0 ? total : Math.abs(goal - total);
        String under = goal <= 0 ? (en ? "eaten, kcal" : "съедено, ккал")
                : over ? (en ? "over goal, kcal" : "сверх цели, ккал") : (en ? "kcal left" : "осталось ккал");
        String title = en ? "CALORIES TODAY" : "КАЛОРИИ ЗА ДЕНЬ";
        String summary = goal > 0
                ? (en ? "Eaten " + total + " of " + goal : "Съедено " + total + " из " + goal)
                : (en ? "No goal set" : "Цель не задана");

        float d = Math.min(3f, c.getResources().getDisplayMetrics().density);
        Bitmap bmp = Bitmap.createBitmap(Math.round(w * d), Math.round(h * d), Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bmp);
        cv.scale(d, d);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        Typeface serif = Typeface.create(Typeface.SERIF, Typeface.BOLD);

        p.setColor(bg);
        cv.drawRoundRect(new RectF(0, 0, w, h), 22, 22, p);
        p.setStyle(Paint.Style.STROKE);
        p.setColor(accent);
        p.setStrokeWidth(2);
        cv.drawRoundRect(new RectF(1, 1, w - 1, h - 1), 21, 21, p);
        p.setColor(0x66D8AB55);
        p.setStrokeWidth(1);
        cv.drawRoundRect(new RectF(5, 5, w - 5, h - 5), 17, 17, p);
        p.setStyle(Paint.Style.FILL);

        float pad = 14;
        p.setTypeface(serif);
        p.setColor(ink);
        text(cv, p, title, pad, pad + 14, w - 2 * pad, 15, Paint.Align.LEFT);
        float top = pad + 22;

        boolean wide = w >= h * 1.15f;
        boolean showRows = wide || h >= 210;
        float ring, cx, cy, listX, listY, listW, listH;
        if (wide) {
            ring = Math.min(h - top - pad - 14, w * 0.36f);
            cx = pad + ring / 2;
            cy = top + ring / 2 + 2;
            listX = pad + ring + 12;
            listY = top;
            listW = w - listX - pad;
            listH = h - top - pad;
        } else {
            ring = showRows ? Math.min(w * 0.5f, h - top - pad - 112) : Math.min(w - 2 * pad, h - top - pad - 14);
            cx = w / 2f;
            cy = top + ring / 2 + 2;
            listX = pad;
            listY = top + ring + 20;
            listW = w - 2 * pad;
            listH = h - listY - pad;
        }

        float stroke = Math.max(6, ring * 0.085f);
        RectF oval = new RectF(cx - ring / 2 + stroke / 2, cy - ring / 2 + stroke / 2,
                cx + ring / 2 - stroke / 2, cy + ring / 2 - stroke / 2);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(stroke);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setColor(track);
        cv.drawArc(oval, 0, 360, false, p);
        if (goal > 0 && total > 0) {
            p.setColor(over ? 0xFFC0353D : accent);
            cv.drawArc(oval, -90, Math.min(360f, 360f * total / goal), false, p);
        }
        p.setStyle(Paint.Style.FILL);
        p.setColor(ink);
        float inner = ring - 2 * stroke - 6;
        text(cv, p, String.valueOf(big), cx, cy + ring * 0.04f, inner, ring * 0.25f, Paint.Align.CENTER);
        p.setTypeface(Typeface.SERIF);
        if (ring >= 66)
            text(cv, p, under, cx, cy + ring * 0.2f, inner, Math.max(9, ring * 0.095f), Paint.Align.CENTER);
        if (ring >= 70)
            text(cv, p, summary, cx, cy + ring / 2 + 13, wide ? ring + 8 : listW, 11, Paint.Align.CENTER);

        if (showRows) {
            float step = Math.min(34, listH / 4f);
            float size = Math.max(9.5f, Math.min(13, step * 0.45f));
            for (int i = 0; i < 4; i++) {
                float y = listY + i * step;
                long part = Math.round(goal * SHARE[i]);
                // на узком виджете сначала убираем «ккал», потом цель, чтобы название читалось целиком
                p.setTypeface(Typeface.SERIF);
                p.setTextSize(size);
                float room = listW - 19 - p.measureText(names[i]);
                String value = eaten[i] + (goal > 0 ? " / " + part : "") + " " + kcal;
                if (p.measureText(value) > room) value = eaten[i] + (goal > 0 ? " / " + part : "");
                if (p.measureText(value) > room) value = String.valueOf(eaten[i]);
                p.setColor(COLORS[i]);
                cv.drawCircle(listX + 4, y + size * 0.62f, 4, p);
                p.setColor(ink);
                float valueW = Math.min(p.measureText(value), listW * 0.62f);
                text(cv, p, value, listX + listW, y + size, valueW, size, Paint.Align.RIGHT);
                text(cv, p, names[i], listX + 13, y + size, listW - valueW - 19, size, Paint.Align.LEFT);
                float by = y + size + 4;
                p.setColor(track);
                cv.drawRoundRect(new RectF(listX + 13, by, listX + listW, by + 4), 2, 2, p);
                float ratio = goal > 0 ? (float) eaten[i] / Math.max(1, part) : total > 0 ? (float) eaten[i] / total : 0;
                if (ratio > 0) {
                    p.setColor(COLORS[i]);
                    cv.drawRoundRect(new RectF(listX + 13, by, listX + 13 + (listW - 13) * Math.min(1f, ratio), by + 4), 2, 2, p);
                }
            }
        }
        v.setImageViewBitmap(R.id.mw_img, bmp);
        v.setContentDescription(R.id.mw_img, title + ": " + big + " " + under);
    }

    /** Текст, который уменьшается (а в крайнем случае обрезается), чтобы не наезжать на соседей. */
    private static void text(Canvas cv, Paint p, String s, float x, float y, float maxW, float size, Paint.Align align) {
        p.setTextAlign(Paint.Align.LEFT);
        p.setTextSize(size);
        float width = p.measureText(s);
        if (width > maxW && width > 0) p.setTextSize(Math.max(size * 0.7f, size * maxW / width));
        if (p.measureText(s) > maxW) {
            while (s.length() > 1 && p.measureText(s + "…") > maxW) s = s.substring(0, s.length() - 1);
            s = s + "…";
        }
        p.setTextAlign(align);
        cv.drawText(s, x, y, p);
    }
}
