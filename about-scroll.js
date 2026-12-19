/* About: "Zoom-through" scroll animation, scrubbed by the mouse wheel / touch scroll.
   Works on the existing markup (only a decorative, text-free grid layer is added). */
(function () {
  var sec = document.getElementById("about");
  if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var wrap = sec.querySelector(".wrap"), tag = sec.querySelector(".tag"), h2 = sec.querySelector("h2"),
      paras = [].slice.call(sec.querySelectorAll(".about-copy p")), card = sec.querySelector(".about-layout .card");
  if (!wrap || !h2 || !card) return;

  var floor = document.createElement("div");
  floor.className = "ab-floor"; floor.setAttribute("aria-hidden", "true"); floor.appendChild(document.createElement("i"));
  sec.insertBefore(floor, sec.firstChild);

  var pinned = null, zoom = { dx: 0, dy: 0, S: 1.8 }, mx = 0, my = 0;
  var fine = matchMedia("(pointer:fine)").matches;
  var all = [tag, h2, card].concat(paras).filter(Boolean);

  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function clear() {
    all.forEach(function (e) { ["transform", "opacity", "filter", "clip-path", "box-shadow", "transform-origin"].forEach(function (k) { e.style.removeProperty(k); }); });
    sec.style.removeProperty("--fo"); sec.style.removeProperty("--fy");
  }

  // measure where the heading sits when pinned, so it can start big in the middle of the screen
  function measure() {
    if (!pinned) return;
    h2.style.transform = "none";
    var r = h2.getBoundingClientRect(), w = wrap.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    zoom.dx = vw / 2 - (r.left + r.width / 2);
    zoom.dy = vh / 2 - ((r.top - w.top) + r.height / 2);
    zoom.S = Math.max(1.2, Math.min(2.6, vw * 0.9 / Math.max(1, r.width)));
  }

  function frame() {
    var want = innerWidth > 860 && innerHeight >= 640;
    if (want !== pinned) { pinned = want; sec.classList.toggle("ab-pin", pinned); clear(); measure(); }
    var r = sec.getBoundingClientRect(), vh = innerHeight;
    var p = pinned ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh * 0.92 - r.top) / (vh * 0.6));
    var rtl = getComputedStyle(h2).direction === "rtl", d = rtl ? -1 : 1;

    // heading: starts huge and blurred in the middle, settles into place
    var e = ease(seg(p, 0, pinned ? 0.3 : 0.5)), k = 1 - e;
    if (k <= 0.001) { h2.style.transform = ""; h2.style.filter = ""; }
    else if (pinned) {
      h2.style.transformOrigin = "center center";
      h2.style.transform = "translate3d(" + (zoom.dx * k).toFixed(1) + "px," + (zoom.dy * k).toFixed(1) + "px,0) scale(" + (1 + (zoom.S - 1) * k).toFixed(3) + ")";
      h2.style.filter = "blur(" + (k * 3).toFixed(1) + "px) drop-shadow(0 0 " + (28 * k).toFixed(0) + "px color-mix(in srgb,var(--g2) 80%,transparent))";
    } else {
      h2.style.transformOrigin = rtl ? "right center" : "left center";
      h2.style.transform = "scale(" + (1 + 0.12 * k).toFixed(3) + ")";
      h2.style.filter = "blur(" + (k * 4).toFixed(1) + "px)";
    }
    if (tag) tag.style.opacity = pinned ? seg(p, 0.22, 0.32) : seg(p, 0, 0.2);

    // copy: curtain rises one block after another
    paras.forEach(function (b, i) {
      var s = ease(seg(p, pinned ? 0.24 + i * 0.08 : 0.12 + i * 0.1, pinned ? 0.46 + i * 0.08 : 0.4 + i * 0.1));
      if (s >= 1) { b.style.opacity = ""; b.style.transform = ""; b.style.clipPath = ""; return; }
      b.style.opacity = s.toFixed(3);
      b.style.transform = "translate3d(0," + ((1 - s) * 40).toFixed(1) + "px,0)";
      b.style.clipPath = "inset(-4px 0 " + ((1 - s) * 100).toFixed(1) + "% 0)";
    });

    // JSON card: flies in from depth, then drifts and follows the pointer
    var c = ease(seg(p, pinned ? 0.3 : 0.2, pinned ? 0.64 : 0.7));
    var idle = pinned ? (seg(p, 0.64, 1) - 0.5) * 10 : 0, tx = pinned && fine ? mx * 5 : 0, ty = pinned && fine ? my * 5 : 0;
    if (c >= 1 && !pinned) { card.style.opacity = ""; card.style.transform = ""; card.style.boxShadow = ""; }
    else {
      card.style.opacity = clamp(c * 2.5).toFixed(3);
      card.style.boxShadow = "0 30px 80px rgba(0,0,0,.28),0 0 " + (60 * c).toFixed(0) + "px color-mix(in srgb,var(--g2) " + Math.round(25 * c) + "%,transparent)";
      card.style.transform = "perspective(1400px) translate3d(" + ((1 - c) * 110 * d).toFixed(1) + "px,0," + (-1200 * (1 - c)).toFixed(0) + "px) rotateY(" +
        (d * (-40 * (1 - c) + idle) + tx).toFixed(2) + "deg) rotateX(" + (14 * (1 - c) - ty).toFixed(2) + "deg)";
    }

    // neon grid floor
    sec.style.setProperty("--fo", (seg(p, 0.1, 0.4)).toFixed(3));
    sec.style.setProperty("--fy", (p * 600).toFixed(0) + "px");
  }

  var q = 0;
  function schedule() { if (!q) q = requestAnimationFrame(function () { q = 0; frame(); }); }
  function relayout() { measure(); schedule(); }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", relayout);
  addEventListener("site-language-change", function () { setTimeout(relayout, 0); });
  if (fine) addEventListener("pointermove", function (ev) { mx = ev.clientX / innerWidth - 0.5; my = ev.clientY / innerHeight - 0.5; if (pinned) schedule(); }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  frame();
})();
