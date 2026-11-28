# باني العروض والأسعار (Proposal & Quote Builder)

**النسخة الشغالة أونلاين:** [markkirollos.github.io/proposal-quote-builder](https://markkirollos.github.io/proposal-quote-builder/) — نفس الأداة في المتصفح من غير تنزيل.


حوّل بنود الشغل لعرض سعر احترافي وقابل للطباعة في دقايق:

- بنود بأسعار وكميات ووحدات — الإجماليات والضريبة بتحسب لوحدها وأنت بتكتب.
- مراحل المشروع وجدول زمني بإجمالي الأسابيع.
- شروط دفع وملاحظات، تاريخ وصلاحية العرض، وعملة من اختيارك (EGP/USD/SAR/AED/OMR).
- الناتج ملف HTML مستقل: ابعته للعميل أو اطبعه PDF من المتصفح.
- شغال **أوفلاين 100%** — مفيش سيرفر ولا حسابات.

![عرض سعر متولد](screenshots/demo.png)

## طريقة التشغيل (من غير أي برامج)

**الخطوة 1:** فك ضغط الفولدر وافتحه.

![الخطوة 1](guide/step1.png)

**الخطوة 2:** دبل كليك على `index.html`. (أو `start-windows.bat` لو ويندوز، `start-mac.command` لو ماك.)

![الخطوة 2](guide/step2.png)

**الخطوة 3:** املا البيانات والبنود واضغط «اعمل العرض» — أو «جرّب مثال جاهز». بعدها «نزّل العرض» أو «اطبع / PDF».

![الخطوة 3](guide/step3.png)

> مفيش أي أوامر ولا تيرمنال. لو ويندوز سألك عن فتح الملف، اختار المتصفح.

## مثال فعلي

مدخلات المثال في [`sample/sample-brief.json`](sample/sample-brief.json) والعرض المتولد الحقيقي في [`demo-output/sample-quote.html`](demo-output/sample-quote.html) (افتحه في المتصفح).

## حدود الأمانة

- الأداة بتحسب وتنسّق بس — **التسعير نفسه عليك**: راجع أرقامك وشروطك قبل ما تبعت.
- العرض الناتج مش عقد قانوني؛ النسخة بتقول كده في الفوتر وبتتأكد بالتوقيع.
- مفيش حفظ تلقائي: لو قفلت الصفحة البيانات بتروح. نزّل الـ HTML وخلاص، أو سجل البنود عندك.

## للمطورين (اختياري)

إعادة توليد ملف الديمو: `node dev/generate-demo.js`.

## الرخصة

MIT — انظر [LICENSE](LICENSE).

---

# Proposal & Quote Builder (English)

Turn scope lines into a clean, printable agency proposal/quote in minutes: priced line items with live totals and VAT, project phases with a total timeline, payment terms, validity, and your currency (EGP/USD/SAR/AED/OMR). Exports a standalone HTML you email or print to PDF. **Fully offline.**

## Run it (no setup)

1. Unzip the folder.
2. Double-click `index.html` (or `start-windows.bat` / `start-mac.command`).
3. Fill the form, hit «اعمل العرض» — or run the ready sample.

Sample input: [`sample/sample-brief.json`](sample/sample-brief.json) · actual output: [`demo-output/sample-quote.html`](demo-output/sample-quote.html).

## Honest limits

- It calculates and formats only; pricing judgment is yours.
- The output is not a legal contract (its footer says so).
- No autosave: download the HTML when done.

## License

MIT — see [LICENSE](LICENSE).
