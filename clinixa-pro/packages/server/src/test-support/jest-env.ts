/**
 * @fileoverview متغيرات البيئة الافتراضية للاختبارات
 * @description env.ts بيرفض يشتغل من غير JWT_SECRET (٣٢ حرف على الأقل)، والاختبارات
 *              كانت بتعتمد على وجود .env محلي — وده مش موجود على أي جهاز نضيف ولا في CI.
 *              هنا بنحط قيم اختبار آمنة قبل تحميل التطبيق، والملف بيشتغل قبل أي import.
 */

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  process.env.JWT_SECRET = 'clinixa-test-jwt-secret-key-0123456789abcdef';
}

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'test';
}

process.env.SYNC_ENABLED = process.env.SYNC_ENABLED ?? 'false';

// قاعدة بيانات اختبار في ملف مؤقت: اختبارات النسخ الاحتياطي بتنسخ ملف قاعدة البيانات،
// وده مستحيل مع قاعدة in-memory. كل عملية Jest بتاخد ملف لوحدها.
if (!process.env.SQLITE_DB_PATH) {
  process.env.SQLITE_DB_PATH = '/tmp/clinixa-test-' + process.pid + '-' + Date.now() + '.db';
}
