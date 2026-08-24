# RK Interior Studio — بورتفوليو رمضان قطب (Interior Only)

موقع بورتفوليو ثابت (HTML/CSS/JS بدون أي أدوات بناء) متخصص في **التصميم الداخلي والخارجي واللاندسكيب فقط** — تم إزالة كل ما يخص الجرافيك ديزاين. يفتح مباشرة بفتح `index.html` في المتصفح، أو برفعه على أي استضافة عادية.

## هيكل الملفات
```
/index.html                الصفحة الرئيسية (Interior + Exterior)
/interior-design.html      قسم التصميم الداخلي
/exterior-design.html      قسم التصميم الخارجي واللاندسكيب
/project.html              قالب صفحة المشروع الواحد (يعمل بمعامل ?id=)
/about.html                من أنا — مصمم داخلي فقط
/contact.html              تواصل معي
/room-designer.html        أداة مخطط 2D
/css/style.css             كل تنسيقات الموقع
/js/projects-data.js       بيانات كل المشاريع (يتولد تلقائي من images/projects-by-name)
/js/projects.js            رندر المشاريع + الفلتر + صفحة التفاصيل
/js/main.js                السلوكيات: القوائم، الفلاتر، اللايت بوكس، السكرول
/images/projects-by-name/  صور المشاريع مقسمة interior / exterior
/images/homepage/          صور الهيرو والخدمات (interior فقط)
/images/brand/              شعار وغلاف
```

## إزاي تضيف مشروع جديد
1. روح لمجلد `images/projects-by-name/interior/` أو `exterior/`
2. اعمل فولدر جديد باسم المشروع
3. حط جوّاه صور المشروع (أول صورة أبجديًا = صورة الغلاف) — يفضل WebP
4. (اختياري) اعمل ملف `info.txt` جواه:
   ```
   العنوان: شقة طنطا
   التصنيف: شقق سكنية
   الموقع: طنطا
   السنة: 2024
   مميز: نعم
   ```
5. شغّل `node scripts/build-projects.js` أو `npm run build` — هيولّد `js/projects-data.js`
6. ارفع على Cloudflare

## ملاحظات
- الموقع RTL بالكامل ومبني بخط Cairo (Google Fonts).
- فورم التواصل يحوّل لواتساب مباشرة.
- الموقع الآن interior only — 30 مشروع حالياً (29 داخلي + 1 خارجي).
- صور الهوم 3 صور فقط: interior + exterior + فيديوهات.
