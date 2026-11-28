/* app.js — wires the form to the quote engine. Everything runs locally. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var last = null;

  function itemRow(d, q, u, p) {
    var div = document.createElement("div");
    div.className = "line";
    div.innerHTML = '<input class="i_desc" placeholder="مثال: إدارة 4 منصات شهريًا"><input class="i_qty" type="number" min="1" value="1"><input class="i_unit" value="شهر"><input class="i_price" type="number" min="0" value="0"><button class="danger" title="امسح">×</button>';
    if (d != null) { div.querySelector(".i_desc").value = d; div.querySelector(".i_qty").value = q; div.querySelector(".i_unit").value = u; div.querySelector(".i_price").value = p; }
    div.querySelector(".danger").addEventListener("click", function () { div.remove(); calc(); });
    div.querySelectorAll("input").forEach(function (i) { i.addEventListener("input", calc); });
    $("items").appendChild(div);
  }
  function phaseRow(n, w, notes) {
    var div = document.createElement("div");
    div.className = "line";
    div.style.gridTemplateColumns = "2fr 1fr 2fr auto";
    div.innerHTML = '<input class="p_name" placeholder="مثال: استراتيجية وتجهيز"><input class="p_weeks" type="number" min="1" value="1"><input class="p_notes" placeholder="ملاحظات (اختياري)"><button class="danger" title="امسح">×</button>';
    if (n != null) { div.querySelector(".p_name").value = n; div.querySelector(".p_weeks").value = w; div.querySelector(".p_notes").value = notes; }
    div.querySelector(".danger").addEventListener("click", function () { div.remove(); });
    $("phases").appendChild(div);
  }

  function readItems() {
    var out = [];
    document.querySelectorAll("#items .line").forEach(function (l) {
      out.push({
        desc: l.querySelector(".i_desc").value, qty: l.querySelector(".i_qty").value,
        unit: l.querySelector(".i_unit").value, price: l.querySelector(".i_price").value
      });
    });
    return out;
  }
  function readPhases() {
    var out = [];
    document.querySelectorAll("#phases .line").forEach(function (l) {
      out.push({ name: l.querySelector(".p_name").value, weeks: l.querySelector(".p_weeks").value, notes: l.querySelector(".p_notes").value });
    });
    return out;
  }

  function calc() {
    var q = QuoteEngine.build({ items: readItems(), currency: $("currency").value, taxPct: $("taxPct").value });
    $("totals").innerHTML = q.items.length
      ? "الإجمالي قبل الضريبة: " + q.subtotal.toLocaleString("en-US") + " " + q.currency +
        (q.taxPct > 0 ? " · ضريبة " + q.taxPct + "%: " + Math.round(q.tax).toLocaleString("en-US") : "") +
        " · <b>النهائي: " + Math.round(q.total).toLocaleString("en-US") + " " + q.currency + "</b>"
      : "";
  }

  function run() {
    var err = $("err");
    var items = readItems().filter(function (i) { return i.desc.trim(); });
    if (!items.length) { err.style.display = "block"; err.textContent = "ضيف بند واحد على الأقل باسم وسعر."; return; }
    err.style.display = "none";
    var q = QuoteEngine.build({
      agency: $("agency").value, client: $("client").value, project: $("project").value,
      date: $("date").value, validDays: $("validDays").value, currency: $("currency").value,
      taxPct: $("taxPct").value, items: items, phases: readPhases(),
      terms: $("terms").value.split("\n"), notes: $("notes").value
    });
    var html = QuoteEngine.renderHTML(q);
    last = { q: q, html: html };
    $("preview").srcdoc = html;
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth" });
  }

  function download(filename, text) {
    var blob = new Blob([text], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  $("addItem").addEventListener("click", function () { itemRow(); });
  $("addPhase").addEventListener("click", function () { phaseRow(); });
  $("go").addEventListener("click", run);
  $("dlHtml").addEventListener("click", function () {
    if (last) download("quote-" + (last.q.project || "proposal").replace(/\s+/g, "-") + ".html", last.html);
  });
  ["currency", "taxPct"].forEach(function (id) { $(id).addEventListener("input", calc); });
  $("sample").addEventListener("click", function () {
    $("agency").value = "Demo Studio"; $("client").value = "شركة تجريبية";
    $("project").value = "إدارة سوشيال ميديا Q1"; $("taxPct").value = 14;
    $("items").innerHTML = ""; $("phases").innerHTML = "";
    itemRow("إدارة 4 منصات (محتوى + نشر + موديريشن)", 3, "شهر", 25000);
    itemRow("تصوير يوم كامل (فيديو + صور)", 2, "يوم", 8000);
    itemRow("تصميم الهوية الشهرية للبوستات", 3, "شهر", 6000);
    phaseRow("استراتيجية وتجهيز", 2, "أبحاث جمهور + دليل محتوى");
    phaseRow("إنتاج ونشر", 10, "4 أسابيع تصوير مسبق");
    run();
  });
  (function () { var d = new Date(); $("date").value = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); })();
  itemRow(); phaseRow();
})();

/* Dev/demo helper: open index.html#demo to auto-run the sample. */
window.addEventListener("load", function () {
  if (location.hash === "#demo") {
    var b = document.getElementById("sample");
    if (b) b.click();
  }
});
