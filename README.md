# استودیو پلینت — Architecture studio

سایت یک استودیوی معماری و طراحی داخلی («استودیو پلینت») به زبان فارسی و
راست‌چین. صفحه اصلی با هیروی سفید و دوستونه باز می‌شود (تیتر، دکمه بزرگ منو و
شماره‌ای که می‌چرخد)، سپس یک عکس تمام‌عرض با پلاک‌های روی‌هم‌افتاده پروژه و یک
کارت شیشه‌ای، نوار گونه‌ها، نمایش تیره پروژه‌ها با صفحه‌گردان، رویکرد استودیو و
کارهای گزیده.

پشت این صفحه، یک سایت کامل است:

- **کارها** (`/work`): فیلتر بر پایه گونه، مرتب‌سازی، جابه‌جایی میان شبکه و
  فهرست، و ذخیره پروژه‌ها. فیلترها در نشانی می‌مانند و پروژه‌های ذخیره‌شده در
  مرورگر (localStorage).
- **صفحه پروژه** (`/work/:slug`): اعداد، اصول، گالری با نمایش تمام‌صفحه و
  پروژه قبلی/بعدی.
- **استودیو**، **خدمات** (رشته‌ها، فرآیند شش‌مرحله‌ای، پرسش‌های دستمزد)،
  **مجله** با مقاله‌ها، **فرصت‌های شغلی** (موقعیت‌ها و فرم درخواست) و
  **شروع یک پروژه** (`/contact`)، یک درخواست چهارمرحله‌ای که پیش‌نویسش تا
  ارسال در مرورگر می‌ماند.
- صفحه ۴۰۴ و راهنمای سبک زنده در `/styleguide` (از پانوشت و منو هم در دسترس است).

## اجرا

```sh
bun install
bun run dev        # http://localhost:5301 (Vite + Worker در workerd)
bun run build      # dist/client (فایل‌های ایستا) + dist/architecture_studio/index.js (Worker)
bun run typecheck
```

## ویرایش

- **همه متن‌ها، اعداد و پروژه‌ها در `src/content.ts` هستند.** از همان‌جا شروع کنید.
  - `SITE`: نام، ایمیل، تلفن، دفترها و شبکه‌های اجتماعی.
  - `PROJECTS`: کارها. `FEATURED` پروژه‌های صفحه اصلی را انتخاب می‌کند.
  - `HOME`، `STUDIO`، `TEAM`، `AWARDS`، `REVIEWS`، `SERVICES`، `PROCESS`،
    `FAQS`، `POSTS`، `ROLES`، `BRIEF`، `FOOTER`.
- **عکس‌ها پشت یک ثابت به نام `PHOTOS` در `src/content.ts` هستند.** همه
  جانگهدارها عکس‌های خیالی (تولیدشده) معماری و پرتره‌اند، همه `.webp` در
  `public/images/`. برای عکاسی واقعی، `src` هر ورودی را عوض کنید و متن `alt`
  را به‌روز کنید. عکس‌ها سیاه‌وسفید نشان داده می‌شوند (`.photo-grade` در
  `src/styles.css`)؛ برای رنگی‌شدن، پراپ `grade` را از `<Photo>` بردارید.
- **صفحه‌ها** در `src/pages/` و مسیرها در `src/App.tsx` (react-router).
  **اجزا** در `src/components/`.
- **`src/worker/index.ts`** ورکر کلادفلر است:
  - `POST /api/enquiries` (درخواست پروژه) و `POST /api/applications` (استخدام)
    ورودی را می‌سنجند و `201` با شماره پیگیری، `422` با `fieldErrors` و `400`
    برای بدنه غیر JSON برمی‌گردانند.
  - `POST /api/subscribe` ایمیل خبرنامه پانوشت را می‌گیرد.
  - `GET /api/projects` پروژه‌ها را فهرست می‌کند؛ `GET /api/health` مقدار
    `{ ok: true }` می‌دهد؛ هر `/api/*` دیگر ۴۰۴ JSON است.

  سنجش‌ها در `src/shared/validation.ts` هستند و بین فرم‌ها و Worker مشترک‌اند.
  برای نگه‌داشتن درخواست‌ها، این مسیرها را به ایمیل، CRM یا جدول D1 وصل کنید.

### راست‌چین و فارسی

- `index.html` با `lang="fa" dir="rtl"` و قلم **Vazirmatn** از Google Fonts.
- `src/styles.css`: قلم‌ها، فاصله حروف نزدیک صفر، ارتفاع خط بازتر برای فارسی،
  زیرخط پیوندها از سمت راست، و جهت نوار گونه‌ها در حالت RTL.
- کلاس‌های جهت‌دار منطقی‌اند (`ms/me`، `ps/pe`، `start/end`، `text-start`) و
  فلش‌ها با `rtl:-scale-x-100` برمی‌گردند.
- اعداد و تاریخ‌ها با `toLocaleString('fa-IR')` در `src/lib/format.ts` فارسی
  می‌شوند (تاریخ‌ها به تقویم هجری شمسی).

### توکن‌ها (`src/styles.css`)

| گروه | توکن‌ها |
| --- | --- |
| رنگ | `paper`, `mist`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `ash` (فقط متن بزرگ), `night`, `night-2`, `night-line`, `night-muted`, `concrete`, `signal` (زرد), `flare` (نارنجی، فقط پرکردن), `success`, `danger` |
| تایپ | `--font-display` و `--font-sans` هر دو Vazirmatn؛ ابزارها: `font-display`, `font-figure`, `label-track` |
| شعاع | `xs` ۸، `sm` ۱۲، `md` ۱۸، `lg` ۲۶، `xl` ۳۴ (squircle؛ قرص‌ها با `.round`) |
| سایه | `card`, `glass`, `float`, `focus` |
| حرکت | `--duration-fast/base/slow/count/marquee`، `--ease-out-soft`، `--ease-in-out-soft`؛ همه حرکت‌ها با reduced motion می‌ایستند |

ابزارها: `glass` (کارت مات)، `text-silver` (تیتر نقره‌ای روی سیاه)،
`container-page`، `link-underline`.
