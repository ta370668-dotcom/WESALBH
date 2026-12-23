# وِصال على Cloudflare (نسخة معدّلة - اسم وباسورد / رقم وباسورد)

هذه نسخة تطوير محلية مهيأة لواجهة Workers وSQLite في Durable Objects.

## ما تم تعديله
- **إنشاء الحساب (`POST /api/profiles`)**: يطلب الاسم (`name`) وكلمة المرور (`password`)، ويولّد رقم وِصال تلقائياً، ويخزّن كلمة المرور مشفّرة باستخدام **PBKDF2-SHA256 + Salt**.
- **تسجيل الدخول (`POST /api/auth/login`)**: يطلب الرقم (`number`) وكلمة المرور (`password`) ويتحقق منهما قبل إرجاع بيانات الحساب.
- **ملاحظة:** ملف `public/app.js` لم يكن مرفقاً، لذلك تم وضع التعديلات الكاملة في `routes.js` مع مثال توضيحي في `public/auth-example.html` لطريقة الربط.

## التجربة المحلية
```sh
npm install
npm test
npm run dev
```
