/**
 * @fileoverview مفتاح ترخيص اختباري صالح بالتوقيع الحالي
 * @description الـ fixtures القديمة كانت فيها مفاتيح مكتوبة بإيد (CLX-TEST-1234-5678 وغيرها)
 *              والتوقيع بتاعها اتغيّر بعدها، فكل اختبار بيفشل من أول خطوة (الإعداد الأول).
 *              المفتاح هنا مولَّد بالتوقيع الحالي بـ: node license-keygen.js setup 1y
 *              وبنفحصه عند الاستيراد، فلو التوقيع اتغيّر تاني الاختبارات هتفشل برسالة واضحة
 *              تقول إزاي تولّد مفتاح جديد — بدل ٤٣ فشل غامض.
 */

import { verifySetupLicenseKey } from '../modules/license/license.crypto';

/** مفتاح تثبيت صالح لمدة سنة — نفس المفتاح مستخدم في كل ملفات الاختبار */
export const TEST_SETUP_LICENSE_KEY = 'CLX-001Y-5AC1-C7CF-8E30';

const check = verifySetupLicenseKey(TEST_SETUP_LICENSE_KEY);

if (!check.valid) {
  throw new Error(
    'مفتاح الترخيص الاختباري في test-support/license-fixture.ts لم يعد صالحاً — ' +
      'التوقيع في modules/license/license.crypto.ts اتغيّر.\n' +
      'أعد توليد المفتاح: node license-keygen.js setup 1y — ' +
      'وحُطّ الناتج في TEST_SETUP_LICENSE_KEY.'
  );
}
