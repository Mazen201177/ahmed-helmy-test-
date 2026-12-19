/* Home hero: "Depth" scroll animation, scrubbed by the mouse wheel.
   Desktop pins the hero; small screens animate it as it scrolls away.
   No DOM changes, so the i18n text swap keeps working. */
(function () {
  var home = document.getElementById("home");
  if (!home || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var hero = home.querySelector(".hero"), hcol = home.querySelector(".hcol"), pf = home.querySelector(".pf");
  if (!hero || !hcol || !pf) return;
  var tag = hcol.querySelector(".tag"), h1 = hcol.querySelector("h1"), lead = hcol.querySelector(".lead"),
      term = hcol.querySelector(".term"), btns = hcol.querySelector(".btns");
  var all = [tag, h1, lead, term, btns, hcol, pf, hero].filter(Boolean), pinned = false;

  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function blur(v) { return v > 0.05 ? "blur(" + v.toFixed(1) + "px)" : ""; }
  function reset() { all.forEach(function (e) { e.removeAttribute("style"); }); }

  function depth(p, d) {
    tag.style.transform = "translate3d(0," + (-p * 70).toFixed(1) + "px,0)";
    tag.style.opacity = 1 - seg(p, .05, .3);
    h1.style.transformOrigin = d > 0 ? "left center" : "right center";
    h1.style.transform = "translate3d(0," + (-p * 85).toFixed(1) + "px,0) scale(" + (1 + p * .2).toFixed(3) + ")";
    h1.style.opacity = 1 - seg(p, .55, .95);
    h1.style.filter = blur(seg(p, .5, 1) * 12);
    lead.style.transform = "translate3d(0," + (-p * 80).toFixed(1) + "px,0)";
    lead.style.opacity = 1 - seg(p, .1, .55);
    term.style.transform = "perspective(900px) translate3d(" + (-d * p * 170).toFixed(1) + "px," + (p * 30).toFixed(1) + "px,0) rotateY(" + (d * p * 22).toFixed(1) + "deg)";
    term.style.opacity = 1 - seg(p, .3, .8);
    btns.style.transform = "translate3d(0," + (p * 60).toFixed(1) + "px,0)";
    btns.style.opacity = 1 - seg(p, .1, .5);
    pf.style.transform = "perspective(1000px) translate3d(0," + (-p * 100).toFixed(1) + "px,0) rotateY(" + (-d * p * 26).toFixed(1) + "deg) rotateX(" + (p * 8).toFixed(1) + "deg) scale(" + (1 + p * .1).toFixed(3) + ")";
    pf.style.opacity = 1 - seg(p, .75, 1);
  }

  function frame() {
    var want = innerWidth > 860 && innerHeight >= 620;
    if (want !== pinned) { pinned = want; home.classList.toggle("hx-pin", pinned); reset(); }
    var r = home.getBoundingClientRect();
    var p = pinned ? clamp(-r.top / Math.max(1, r.height - innerHeight)) : clamp(-r.top / (r.height * .8));
    depth(p, getComputedStyle(hero).direction === "rtl" ? -1 : 1);
  }

  var q = 0;
  function schedule() { if (!q) q = requestAnimationFrame(function () { q = 0; frame(); }); }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("site-language-change", function () { setTimeout(schedule, 0); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  frame();
})();
