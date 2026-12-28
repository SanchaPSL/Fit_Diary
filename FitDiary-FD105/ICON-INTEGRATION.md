# Иконка FitDiary для Android

В каталоге `res/` находятся launcher-ресурсы для `app/src/main/res/`: mipmap-версии `ic_launcher.png`, foreground для adaptive icon и XML-конфигурация Android 8+. Скопируйте содержимое `res/` в `app/src/main/res/` существующего Android-проекта и укажите в `AndroidManifest.xml` внутри `<application>`:

```xml
android:icon="@mipmap/ic_launcher"
android:roundIcon="@mipmap/ic_launcher"
```
