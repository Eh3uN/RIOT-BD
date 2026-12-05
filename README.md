# RIOT

تجربهٔ تک‌صفحه‌ای تولد با HTML، CSS و JavaScript، آماده برای GitHub Pages.

## اجرای محلی

```bash
npm install
npm run dev
```

## ساخت نسخهٔ انتشار

```bash
npm run build
npm run preview
```

محتوای نهایی در پوشهٔ `dist` ساخته می‌شود. workflow موجود در `.github/workflows/pages.yml` با اجرای دستی، این پوشه را با GitHub Actions منتشر می‌کند. در تنظیمات مخزن، بخش **Settings → Pages → Build and deployment → Source** را روی **GitHub Actions** قرار دهید. مسیر پایهٔ پروژه در `vite.config.js` برای مخزن `RIOT-BD` تنظیم شده است.

فایل موسیقی اصلی در `src/music` نگهداری می‌شود و هنگام ساخت، Vite آن را همراه خروجی انتشار قرار می‌دهد. نام‌ها و متن تشکر برای تکمیل آینده در `src/data/credits.json` هستند؛ تا وقتی این داده‌ها فراهم نشده‌اند، بخشی در سایت نمایش داده نمی‌شود.
