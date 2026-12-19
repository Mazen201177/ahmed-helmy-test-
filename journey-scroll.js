/* Journey: "Chapters" — pinned section, scroll drives a horizontal film. No dependencies. */
(function () {
  var root = document.getElementById("journey");
  if (!root) return;
  var rail = root.querySelector("[data-rail]");
  var panels = [].slice.call(root.querySelectorAll(".jrn-panel"));
  var steps = [].slice.call(root.querySelectorAll(".jrn-step"));
  var bar = root.querySelector("[data-bar]");
  var roll = root.querySelector("[data-roll]");
  var N = panels.length;
  var plain = matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px)");
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  root.style.setProperty("--n", N);

  /* ---------- generative SVG visuals ---------- */
  var V = {
    rings: function () {
      return '<svg viewBox="-200 -200 400 400"><g class="jrn-sp"><circle class="s" r="170" stroke-dasharray="2 10"/><circle class="s soft" r="130"/></g>' +
        '<g class="jrn-sp r"><circle class="s" r="92" stroke-dasharray="40 14"/></g><circle class="s soft" r="52"/><circle class="f jrn-bt" r="9"/>' +
        '<g class="jrn-sp"><circle class="f" cx="170" r="5"/><circle class="f" cx="-92" r="4"/></g></svg>';
    },
    grid: function () {
      var s = '<svg viewBox="-200 -200 400 400">';
      for (var y = -2; y <= 2; y++) for (var x = -2; x <= 2; x++) {
        var d = Math.hypot(x, y), sz = 56 - d * 7;
        s += '<rect class="s jrn-bt' + (d < 1 ? ' tint' : '') + '" style="--d:' + (d * .35).toFixed(2) + 's" x="' + (x * 76 - sz / 2) + '" y="' + (y * 76 - sz / 2) + '" width="' + sz + '" height="' + sz + '" rx="' + (8 + d) + '"/>';
      }
      return s + "</svg>";
    },
    neural: function () {
      var L = [[-150, [-90, 0, 90]], [-50, [-135, -45, 45, 135]], [50, [-135, -45, 45, 135]], [150, [-60, 60]]], lines = "", dots = "";
      L.forEach(function (col, li) { col[1].forEach(function (y, yi) {
        dots += '<circle class="f jrn-bt" style="--d:' + ((li + yi) * .25).toFixed(2) + 's" cx="' + col[0] + '" cy="' + y + '" r="9"/>';
        if (L[li + 1]) L[li + 1][1].forEach(function (y2) { lines += '<line class="s soft" x1="' + col[0] + '" y1="' + y + '" x2="' + L[li + 1][0] + '" y2="' + y2 + '"/>'; });
      }); });
      return '<svg viewBox="-200 -200 400 400"><g class="jrn-fl">' + lines + dots + "</g></svg>";
    },
    layers: function () {
      var slab = function (y, cls, d) { return '<g class="jrn-fl" style="--d:' + d + 's"><path class="s ' + cls + '" d="M0 ' + (y - 70) + " L140 " + y + " L0 " + (y + 70) + " L-140 " + y + 'Z"/></g>'; };
      return '<svg viewBox="-200 -200 400 400">' + slab(70, "", 0) + slab(10, "tint", .4) + slab(-50, "tint", .8) +
        '<g class="jrn-fl" style="--d:1.2s"><path class="s" d="M0 -190 L0 -150"/><circle class="f jrn-bt" cy="-196" r="6"/></g></svg>';
    },
    orbit: function () {
      return '<svg viewBox="-200 -200 400 400"><ellipse class="s soft" rx="180" ry="70" transform="rotate(-24)"/><ellipse class="s soft" rx="180" ry="70" transform="rotate(24)"/>' +
        '<ellipse class="s" rx="120" ry="40" stroke-dasharray="3 9"/><circle class="f jrn-bt" r="26"/><circle class="s" r="42"/>' +
        '<circle class="f" r="7"><animateMotion dur="9s" repeatCount="indefinite" path="M-180 0 A180 70 0 1 1 180 0 A180 70 0 1 1 -180 0"/></circle>' +
        '<circle class="f" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M-120 0 A120 40 0 1 0 120 0 A120 40 0 1 0 -120 0"/></circle></svg>';
    }
  };
  panels.forEach(function (p) { var v = p.querySelector("[data-vis]"); if (v) v.innerHTML = V[v.getAttribute("data-vis")](); });

  /* ---------- colours follow the active theme ---------- */
  var colors = [];
  function readColors() {
    colors = panels.map(function (p) { return getComputedStyle(p).getPropertyValue("--c").split(",").map(Number); });
    request();
  }
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  /* ---------- scroll model ---------- */
  var lastRgb = "", top = 0, span = 1, vw = innerWidth, smooth = 0, ticking = false, last = 0;
  function measure() {
    vw = rail.parentElement.clientWidth;
    top = root.getBoundingClientRect().top + scrollY;
    span = Math.max(1, root.offsetHeight - innerHeight);
  }
  function frame() {
    ticking = false;
    if (plain.matches) return;
    top = root.getBoundingClientRect().top + scrollY;   // re-read: content above may still be loading
    var raw = clamp((scrollY - top) / span, 0, 1);
    var now = performance.now(), dt = Math.min(.05, (now - (last || now - 16)) / 1000); last = now;
    smooth += (raw - smooth) * (1 - Math.exp(-dt * 7));   // frame-rate independent easing
    if (Math.abs(raw - smooth) > .0002) request(); else last = 0;
    var f = smooth * (N - 1);
    rail.style.transform = "translate3d(" + (-f * vw) + "px,0,0)";
    panels.forEach(function (p, i) {
      var t = i - f, far = Math.abs(t) > 1.25;
      if (far && p._far) return;           // off-screen panel already parked: skip style work
      p._far = far;
      p.style.setProperty("--t", t.toFixed(4));
      p.style.setProperty("--a", Math.min(1, Math.abs(t)).toFixed(4));
    });
    if (colors.length) {
      var i0 = Math.floor(clamp(f, 0, N - 1)), i1 = Math.min(N - 1, i0 + 1), k = Math.round((f - i0) * 24) / 24;   // 24 colour steps: far fewer subtree restyles
      var rgb = colors[i0].map(function (v, j) { return Math.round(lerp(v, colors[i1][j], k)); }).join(",");
      if (rgb !== lastRgb) { lastRgb = rgb; root.style.setProperty("--rgb", rgb); }
    }
    var cur = Math.round(f);
    roll.style.transform = "translateY(" + (-cur) + "em)";
    steps.forEach(function (s, i) { s.classList.toggle("is-done", i <= cur); s.classList.toggle("is-cur", i === cur); });
    bar.style.setProperty("--p", smooth.toFixed(4));
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function goTo(i) { scrollTo({ top: top + (clamp(i, 0, N - 1) / (N - 1)) * span, behavior: "smooth" }); }

  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", function () { measure(); request(); });
  addEventListener("site-language-change", function () { setTimeout(function () { measure(); request(); }, 50); });
  if (plain.addEventListener) plain.addEventListener("change", function () { measure(); request(); });
  steps.forEach(function (s, i) { s.addEventListener("click", function () { goTo(i); }); });
  addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || plain.matches) return;
    var r = root.getBoundingClientRect(); if (r.top > 0 || r.bottom < innerHeight) return;
    goTo(Math.round(smooth * (N - 1)) + (e.key === "ArrowRight" ? 1 : -1));
  });
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); request(); }).observe(root);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); request(); });

  readColors(); measure();
  smooth = clamp((scrollY - top) / span, 0, 1);
  frame();
})();
