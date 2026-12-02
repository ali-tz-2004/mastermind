# راه‌اندازی تبلیغ تپسل

این پروژه از Tapsell Plus Android SDK با Capacitor استفاده می‌کند. تبلیغ تمام‌صفحه فقط بعد از پایان بازی و هنگام انتخاب «بازی دوباره» یا «بازگشت به منو» درخواست می‌شود؛ حداکثر در هر سومین بازی تمام‌شده. تغییر صفحه منتظر پاسخ تبلیغ نمی‌ماند و در صورت خطا، پیام در WebView console و Logcat ثبت می‌شود. نسخه وب تبلیغ نشان نمی‌دهد.

## یک‌بار تنظیم روی دستگاه توسعه

1. در پنل تپسل، اپ اندرویدی را ثبت کن و برای آن یک جایگاه از نوع **Interstitial** بساز.
2. از پنل، **App Key / Secret Key** و **شناسه جایگاه Interstitial** را بردار. هر دو لازم‌اند؛ Zone ID را به‌عنوان App Key وارد نکن.
3. فایل نمونه را کپی کن:

   ```bash
   cp android/tapsell.properties.example android/tapsell.properties
   ```

4. فایل `android/tapsell.properties` را باز کن و فقط این دو مقدار را جایگزین کن:

   ```properties
   appKey=کلید_اپ_تپسل
   interstitialZoneId=شناسه_جایگاه_میان_صفحه‌ای
   ```

   این فایل در Git نادیده گرفته می‌شود؛ مقادیر واقعی را commit نکن. این شناسه‌ها در برنامه نصب‌شده قرار می‌گیرند و نباید مانند راز سرور محرمانه فرض شوند.

5. وابستگی‌های وب را نصب و اپ را build و با Capacitor به Android منتقل کن:

   ```bash
   npm ci
   npm run build
   npx cap sync android
   ```

6. پروژه Android را در Android Studio باز کن، build بگیر و روی دستگاه واقعی آزمایش کن. اول از شناسه‌های تست تپسل استفاده کن. روی تبلیغات خودت کلیک نکن.
7. بعد از موفقیت تست، APK/AAB را با همان امضای release اپ فعلی بساز و نسخه جدید را در بازار منتشر کن.

## فایل‌هایی که برای افزودن شناسه‌ها لازم است

فقط `android/tapsell.properties` را روی هر محیط محلی با App Key و Interstitial Zone ID پر کن. اتصال native در `TapsellAdsPlugin.java` و اتصال React در `src/utils/TapsellAds.ts` پیاده شده است.

## منبع SDK

وابستگی Android: `ir.tapsell.plus:tapsell-plus-sdk-android:2.3.3`. الگوی `initialize`, `requestInterstitialAd` و `showInterstitialAd` از نمونه رسمی Tapsell Plus Android گرفته شده است. قبل از انتشار، صفحه رسمی مستندات را برای آخرین نسخه SDK و قوانین فعلی انتشار بررسی کن.
