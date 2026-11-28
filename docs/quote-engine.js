/* quote-engine.js — builds a proposal/quote model and renders printable HTML. Browser + node. No APIs. */
(function (root) {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function money(n, cur) {
    var v = Math.round(n * 100) / 100;
    return v.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " " + cur;
  }

  // input: {agency, client, project, date, validDays, currency, taxPct, items:[{desc, qty, unit, price}], phases:[{name, weeks, notes}], terms[], notes}
  function safe(v, dflt, min, max) { var n = Number(v); if (!isFinite(n) || n === 0 && dflt === 1) return dflt; return Math.min(max, Math.max(min, n)); }
  function localDate() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function build(input) {
    var items = (input.items || []).filter(function (i) { return i.desc && i.desc.trim(); }).map(function (i) {
      var qty = safe(i.qty, 1, 1, 1e6), price = safe(i.price, 0, 0, 1e9);
      return { desc: i.desc.trim(), qty: qty, unit: i.unit || "قطعة", price: price, total: qty * price };
    });
    var subtotal = items.reduce(function (s, i) { return s + i.total; }, 0);
    var taxPct = safe(input.taxPct, 0, 0, 100);
    var tax = subtotal * taxPct / 100;
    var phases = (input.phases || []).filter(function (p) { return p.name && p.name.trim(); });
    var totalWeeks = phases.reduce(function (s, p) { return s + (Number(p.weeks) || 0); }, 0);
    return {
      agency: input.agency || "وكالتك", client: input.client || "العميل",
      project: input.project || "عرض خدمات",
      date: input.date || localDate(),
      validDays: Number(input.validDays) || 14,
      currency: input.currency || "EGP",
      items: items, subtotal: subtotal, taxPct: taxPct, tax: tax, total: subtotal + tax,
      phases: phases, totalWeeks: totalWeeks,
      terms: (input.terms || []).filter(Boolean),
      notes: (input.notes || "").trim(),
      generatedAt: new Date().toISOString()
    };
  }

  var CSS = ""
    + "*{box-sizing:border-box;margin:0;padding:0}"
    + "body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#1c2333;background:#fff;direction:rtl;line-height:1.7}"
    + ".page{max-width:820px;margin:0 auto;padding:40px 32px}"
    + "header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #14213d;padding-bottom:18px;margin-bottom:24px}"
    + "h1{font-size:22px;color:#14213d}.meta{font-size:13px;color:#555;text-align:left;direction:ltr}"
    + "h2{font-size:16px;color:#14213d;margin:26px 0 10px;border-right:3px solid #fca311;padding-right:10px}"
    + "table{width:100%;border-collapse:collapse;font-size:14px}"
    + "th{background:#14213d;color:#fff;padding:8px 10px;text-align:right}"
    + "td{padding:8px 10px;border-bottom:1px solid #e3e6ee}"
    + ".tot td{font-weight:700}.grand td{background:#fff7e6;font-size:16px}"
    + ".phase{border:1px solid #e3e6ee;border-radius:10px;padding:12px 16px;margin-bottom:10px}"
    + ".phase b{color:#274690}"
    + ".terms li{margin-bottom:6px;font-size:14px}"
    + ".notes{background:#f8f9fc;border-radius:10px;padding:12px 16px;font-size:14px}"
    + "footer{margin-top:36px;font-size:12px;color:#888;text-align:center;border-top:1px solid #e3e6ee;padding-top:14px}"
    + "@media print{.page{padding:0}}";

  function renderHTML(q) {
    var rows = q.items.map(function (i, n) {
      return "<tr><td>" + (n + 1) + "</td><td>" + esc(i.desc) + "</td><td>" + i.qty + " " + esc(i.unit) + "</td><td>" + money(i.price, q.currency) + "</td><td>" + money(i.total, q.currency) + "</td></tr>";
    }).join("");
    var taxRow = q.taxPct > 0 ? "<tr class=\"tot\"><td colspan=\"4\">ضريبة قيمة مضافة (" + q.taxPct + "%)</td><td>" + money(q.tax, q.currency) + "</td></tr>" : "";
    var phases = q.phases.map(function (p, n) {
      return '<div class="phase"><b>المرحلة ' + (n + 1) + ": " + esc(p.name) + "</b> — " + (Number(p.weeks) || 0) + " أسبوع" + (p.notes ? "<br>" + esc(p.notes) : "") + "</div>";
    }).join("");
    var terms = q.terms.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    return "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<title>عرض سعر — " + esc(q.project) + "</title>\n<style>" + CSS + "</style>\n</head>\n<body>\n<div class=\"page\">\n"
      + "<header><div><h1>عرض سعر: " + esc(q.project) + "</h1><div>من <b>" + esc(q.agency) + "</b> إلى <b>" + esc(q.client) + "</b></div></div>"
      + '<div class="meta">Date: ' + esc(q.date) + "<br>Valid: " + q.validDays + " days</div></header>\n"
      + "<h2>نطاق العمل والأسعار</h2>\n<table><tr><th>#</th><th>البند</th><th>الكمية</th><th>سعر الوحدة</th><th>الإجمالي</th></tr>" + rows
      + "<tr class=\"tot\"><td colspan=\"4\">الإجمالي قبل الضريبة</td><td>" + money(q.subtotal, q.currency) + "</td></tr>" + taxRow
      + "<tr class=\"grand tot\"><td colspan=\"4\">الإجمالي النهائي</td><td>" + money(q.total, q.currency) + "</td></tr></table>\n"
      + (q.phases.length ? "<h2>المراحل والجدول الزمني (إجمالي ~" + q.totalWeeks + " أسبوع)</h2>\n" + phases + "\n" : "")
      + (q.terms.length ? "<h2>الشروط</h2>\n<ul class=\"terms\">" + terms + "</ul>\n" : "")
      + (q.notes ? "<h2>ملاحظات</h2>\n<div class=\"notes\">" + esc(q.notes) + "</div>\n" : "")
      + "<footer>تم إنشاء العرض بأداة Proposal & Quote Builder — النسخة دي مرجع للطرفين وبتتأكد بالتوقيع.<br><span style=\"direction:ltr\">" + esc(q.agency) + " · " + esc(q.date) + "</span></footer>\n"
      + "</div>\n</body>\n</html>\n";
  }

  var api = { build: build, renderHTML: renderHTML };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  else { root.QuoteEngine = api; }
})(typeof self !== "undefined" ? self : this);
