/* Splash intro: plays once per session, skippable (tap / click / Esc / Enter / Space). */
(function () {
  var el = document.getElementById("intro"), root = document.documentElement;
  if (!el) return;
  if (!root.classList.contains("intro-on")) { el.parentNode.removeChild(el); return; }
  try { sessionStorage.setItem("intro-seen", "1"); } catch (e) {}
  var start = performance.now(), MIN = 3300, MAX = 7000, done = false, loaded = document.readyState === "complete";
  function finish() {
    if (done) return; done = true;
    el.classList.add("out");
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); root.classList.remove("intro-on"); }, 750);
  }
  function check() {
    if (done) return;
    var t = performance.now() - start;
    if ((loaded && t >= MIN) || t >= MAX) finish(); else setTimeout(check, 80);
  }
  addEventListener("load", function () { loaded = true; });
  el.addEventListener("pointerdown", finish);
  addEventListener("keydown", function (e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(); });
  ["wheel", "touchmove"].forEach(function (n) { el.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
  check();
}());
