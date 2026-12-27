# مُجيب — صفحة الهبوط

موقع ثابت (HTML وCSS وJavaScript) بدون مكتبات وبدون خطوة بناء. افتح `index.html` مباشرة، أو شغّل خادمًا محليًا:

```bash
python3 -m http.server 4517
```

ثم افتح http://localhost:4517

## أين أعدّل؟

| ما تريد تعديله | الملف |
|---|---|
| النصوص العربية | `index.html` |
| النصوص الإنجليزية | `js/i18n.js` |
| المحادثات، بيانات اللوحة، رقم واتساب للنموذج والاستفسارات | `js/content.js` |
| أسعار خطط الوكيل | `index.html` (قسم `plans`، الأسعار الشهرية بالدينار الأردني، والخصم السنوي 20% في `js/main.js`) |
| الألوان والمقاسات | أول `css/style.css` (الفاتح في `:root`، والداكن في `data-theme=dark`) |
| الصور | `assets/img/` |

روابط واتساب في التذييل والزر العائم مكتوبة في `index.html`.

## النشر

الملفات بنفس ترتيب مستودع `mujeeb-landing`، ومعها `CNAME` و`_headers`. انسخ المحتوى فوق المستودع ثم انشر كالمعتاد.
ودجت مُجيب الحقيقي (`api.mujeebtech.com/widget.js`) يعمل تلقائيًا على mujeebtech.com فقط، ولا يعمل محليًا.

## الصور

كل الصور من Unsplash برخصة [Unsplash License](https://unsplash.com/license) (استخدام تجاري مجاني).

| الملف | المصوّر | المصدر | ملاحظة |
|---|---|---|---|
| amman | Eric Miyagi | https://unsplash.com/photos/i_2xZUbmyNM | عمّان |
| sector-shop | Jude Al-Safadi | https://unsplash.com/photos/aNJkaVULVOA | محل حلويات في جبل اللويبدة، عمّان |
| cafe | Jan Simons | https://unsplash.com/photos/dTHzJEint88 | درج المظلات، ظهرت في نتائج البحث عن الأردن |
| hero-clinic | Laurent Yasiel | https://unsplash.com/photos/607-cXjrge4 | صورة توضيحية، أُزيل اسم مطرّز عن الزي |
| hero-shop | Jhunelle Francis Sardido | https://unsplash.com/photos/lEAf-Rgs4pQ | صورة توضيحية |
| hero-booking | Salah Regouane | https://unsplash.com/photos/Z2WfmQC-sVk | صورة توضيحية |
| sector-clinic | D Dental Office | https://unsplash.com/photos/t5o3tjnaFMk | صورة توضيحية |
| sector-booking | Floris Van Cauwelaert | https://unsplash.com/photos/InimqyeXpHw | صورة توضيحية |
| team, desk | Vitaly Gariev | https://unsplash.com/photos/pxufajSDluY و https://unsplash.com/photos/wAPhLocO-ms | صور توضيحية |

الخطوط: Alexandria وIBM Plex Sans Arabic (رخصة OFL). الأيقونات: Lucide (ISC) وSimple Icons (CC0).
