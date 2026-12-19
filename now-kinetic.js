/* Now — Kinetic Type
   Scroll passes "focus" from row to row: the active row fills in and grows, the others stay outlined and
   drift left/right alternately (parallax). A rail dot and a 01/06 counter follow progress.
   Works on the existing markup (i18n text swaps keep working). Skipped for prefers-reduced-motion. */
(function () {
  var sec = document.getElementById("now");
  if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var rows = [].slice.call(sec.querySelectorAll(".kt-row")),
      dot = sec.querySelector(".kt-rail i"),
      hud = sec.querySelector(".kt-hud b");
  if (!rows.length || !dot || !hud) return;
  sec.classList.add("kt-live");

  var N = rows.length, sp = 0, act = -1;
  var clamp = function (v, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v)); },
      lerp = function (a, b, t) { return a + (b - a) * t; },
      ease = function (t) { return t * t * (3 - 2 * t); };

  function frame() {
    var rect = sec.getBoundingClientRect(), vh = innerHeight, vw = innerWidth;
    var p = clamp(-rect.top / Math.max(1, rect.height - vh));
    sp = lerp(sp, p, .1);
    if (rect.bottom < 0 || rect.top > vh) { requestAnimationFrame(frame); return; }

    var rtl = document.documentElement.dir === "rtl", t = clamp((sp - .04) / .92), pos = t * (N - 1), wide = vw > 820;
    rows.forEach(function (r, i) {
      var f = ease(clamp(1 - Math.abs(pos - i))), dir = i % 2 ? 1 : -1;
      var x = wide ? dir * (sp - .5) * vw * .2 * (1 - f * .75) : 0;
      if (rtl && x > 0) x *= -.4;   // RTL: rows sit flush against the rail, so only drift away from it
      r.style.setProperty("--f", f.toFixed(3));
      r.style.opacity = (.38 + .62 * f).toFixed(3);
      r.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0) scale(" + (.9 + .1 * f).toFixed(3) + ")";
    });
    dot.style.top = (t * 100).toFixed(2) + "%";
    var a = Math.round(pos);
    if (a !== act) { act = a; hud.textContent = ("0" + (a + 1)).slice(-2); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
