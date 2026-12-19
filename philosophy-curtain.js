/* Philosophy: curtain wipe scrubbed by the mouse wheel.
   Works on the existing markup (no DOM changes), so the i18n text swap keeps working. */
(function () {
  var sec = document.getElementById("philosophy");
  if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var h2 = sec.querySelector("h2"),
      copy = sec.querySelector(".philosophy-copy"),
      paras = [].slice.call(sec.querySelectorAll(".philosophy-copy p")),
      strong = sec.querySelector(".philosophy-copy strong"),
      items = paras.concat(strong ? [strong] : []);
  if (!h2 || !copy) return;

  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  // vertical boundaries between the heading's visual lines
  function headingLines() {
    var range = document.createRange(), top = h2.getBoundingClientRect().top, rows = [];
    range.selectNodeContents(h2);
    [].slice.call(range.getClientRects()).sort(function (a, b) { return a.top - b.top; }).forEach(function (r) {
      var last = rows[rows.length - 1];
      if (last && r.top < last.b - 2) { last.b = Math.max(last.b, r.bottom - top); }
      else rows.push({ t: r.top - top, b: r.bottom - top });
    });
    return rows.length ? rows : [{ t: 0, b: h2.offsetHeight }];
  }

  function frame() {
    var r = sec.getBoundingClientRect(), vh = innerHeight, total = r.height - vh;
    var p = total > 0 ? clamp(-r.top / total) : 1;
    var rtl = getComputedStyle(h2).direction === "rtl";

    // heading: staircase curtain, each line follows the one above it
    var rows = headingLines(), W = h2.offsetWidth, H = h2.offsetHeight, n = rows.length, pts = [];
    var xs = rows.map(function (_, i) {
      var s = ease(seg(p, i * 0.1, i * 0.1 + 0.2));
      return rtl ? W + 24 - s * (W + 60) : -24 + s * (W + 60);
    });
    var edge = rtl ? W + 24 : -24;
    pts.push([edge, -24]);
    rows.forEach(function (row, i) {
      var y0 = i === 0 ? -24 : (rows[i - 1].b + row.t) / 2,
          y1 = i === n - 1 ? H + 24 : (row.b + rows[i + 1].t) / 2;
      pts.push([xs[i], y0], [xs[i], y1]);
    });
    pts.push([edge, H + 24]);
    h2.style.clipPath = p >= 0.35 && xs.every(function (x) { return rtl ? x <= -36 : x >= W + 36; })
      ? "none"
      : "polygon(" + pts.map(function (q) { return q[0].toFixed(1) + "px " + q[1].toFixed(1) + "px"; }).join(",") + ")";

    // paragraphs + closing line: wipe in one after another
    items.forEach(function (el, i) {
      var s = ease(seg(p, 0.38 + i * 0.13, 0.54 + i * 0.13)), dir = rtl ? -1 : 1;
      if (s >= 1) { el.style.clipPath = "none"; el.style.translate = "none"; return; }
      var cut = ((1 - s) * 100).toFixed(1) + "%";
      el.style.clipPath = rtl ? "inset(-4px 0 -4px " + cut + ")" : "inset(-4px " + cut + " -4px 0)";
      el.style.translate = (-(1 - s) * 26 * dir).toFixed(1) + "px 0";
    });

    // the vertical rule grows down alongside
    copy.style.setProperty("--vl", seg(p, 0.3, 0.92).toFixed(3));
  }

  var queued = 0;
  function schedule() { if (!queued) queued = requestAnimationFrame(function () { queued = 0; frame(); }); }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("site-language-change", function () { setTimeout(schedule, 0); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  frame();
})();
