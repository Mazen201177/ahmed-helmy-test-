/* Focus — Warp Tunnel
   السكرول = طيران جوه نفق نجوم: العنوان بيعدي ناحية الكاميرا، والكروت بتيجي من بعيد
   (translateZ) وبتعدي يمين وشمال بالتبادل، والنجوم بتتمط لخطوط حسب سرعة السكرول.
   - بيحافظ على الترجمة (i18n): العنوان بيتقسم لكلمات بعد الترجمة وبيتعاد عند تغيير اللغة.
   - بيقرأ ألوان النجوم من متغيرات الموقع فبيشتغل في dark و light.
   - الماوس بيحرك زاوية الكاميرا. */
(function () {
  var section = document.getElementById("focus");
  if (!section) return;
  var stage = section.querySelector(".ft-stage"),
      intro = section.querySelector(".ft-intro"),
      heading = section.querySelector(".ft-h"),
      world = section.querySelector(".ft-world"),
      cards = [].slice.call(section.querySelectorAll(".ft-card")),
      gauge = section.querySelector(".ft-depth i"),
      canvas = section.querySelector(".ft-warp");
  if (!stage || !canvas || !cards.length) return;

  /* احترام إعداد النظام (زي باقي أقسام الموقع): يفضل الـ grid الثابت */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  section.classList.add("ft-live");

  var clamp = function (v, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t * t * (3 - 2 * t); };

  var N = cards.length, vw = innerWidth, vh = innerHeight;
  var sp = 0, lastY = scrollY, vel = 0, mx = 0, my = 0, tx = 0, ty = 0;

  /* ---------- heading: split into words (بعد الترجمة) ---------- */
  var words = [];
  function splitHeading() {
    var text = (window.siteI18n && window.siteI18n.t)
      ? window.siteI18n.t("Where intelligence meets engineering.")
      : "Where intelligence meets engineering.";
    heading.textContent = "";
    words = text.split(/\s+/).filter(Boolean).map(function (w, i, arr) {
      var s = document.createElement("span");
      s.className = "ft-w"; s.textContent = w;
      heading.appendChild(s);
      if (i < arr.length - 1) heading.appendChild(document.createTextNode(" "));
      return s;
    });
  }
  splitHeading();
  if (window.siteI18n && window.siteI18n.subscribe) window.siteI18n.subscribe(splitHeading);

  /* ---------- warp stars ---------- */
  var SMALL = matchMedia("(max-width: 820px), (pointer: coarse)").matches, COUNT = SMALL ? 130 : 420, DEPTH = 1400, stars = [], colors = { a: "#7FB8FF", b: "#22D3B7", c: "#B79CFF" };
  function seed(s) { s.x = (Math.random() - .5) * 2400; s.y = (Math.random() - .5) * 1600; s.z = Math.random() * DEPTH + 1; s.h = Math.random(); return s; }
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colors.a = cs.getPropertyValue("--star").trim() || colors.a;
    colors.b = cs.getPropertyValue("--c2").trim() || colors.b;
    colors.c = cs.getPropertyValue("--g2").trim() || colors.c;
  }
  readColors();
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function resize() {
    vw = innerWidth; vh = innerHeight;
    var dpr = Math.min(devicePixelRatio || 1, SMALL ? 1.25 : 2);
    canvas.width = vw * dpr; canvas.height = vh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!stars.length) for (var i = 0; i < COUNT; i++) stars.push(seed({}));
  }

  function drawWarp() {
    ctx.clearRect(0, 0, vw, vh);
    var cx = vw / 2 + mx * 40, cy = vh / 2 + my * 28, f = vh * .9;
    var speed = 1.2 + Math.min(Math.abs(vel), 120) * .55, dir = vel < -1 ? -1 : 1;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], z0 = s.z;
      s.z -= speed * dir;
      if (s.z < 1 || s.z > DEPTH) { seed(s); s.z = dir > 0 ? DEPTH : 2; continue; }
      var k0 = f / z0, k1 = f / s.z;
      ctx.globalAlpha = clamp(1 - s.z / DEPTH) * .9 + .05;
      ctx.strokeStyle = s.h > .8 ? colors.b : s.h > .55 ? colors.c : colors.a;
      ctx.lineWidth = .6 + (1 - s.z / DEPTH) * 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + s.x * k0, cy + s.y * k0);
      ctx.lineTo(cx + s.x * k1, cy + s.y * k1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- main loop ---------- */
  function frame() {
    var rect = section.getBoundingClientRect();
    var p = clamp(-rect.top / Math.max(1, rect.height - vh));
    sp = lerp(sp, p, .09);

    var y = scrollY; vel = lerp(vel, y - lastY, .18); lastY = y;
    mx = lerp(mx, tx, .05); my = lerp(my, ty, .05);

    /* الرسم بس لما القسم ظاهر (أداء) */
    var visible = rect.bottom > 0 && rect.top < vh;
    if (!visible) { requestAnimationFrame(frame); return; }

    world.style.perspectiveOrigin = (50 + mx * 10) + "% " + (50 + my * 10) + "%";

    /* 1) intro: الكلمات بتعدي ناحية الكاميرا بالتتابع */
    var ip = clamp(sp / .16);
    for (var i = 0; i < words.length; i++) {
      var local = ease(clamp(ip * 1.5 - i * .14)), w = words[i];
      w.style.transform = "translate3d(" + ((i % 2 ? 1 : -1) * local * 60) + "px," + (-local * 40) + "px,0) scale(" + (1 + local * 3.2) + ")";
      w.style.opacity = 1 - local * 1.1;
      w.style.filter = local > .05 ? "blur(" + (local * 6) + "px)" : "none";
    }
    intro.style.visibility = ip >= 1 ? "hidden" : "visible";

    /* 2) cards: كل كارت بيجي من بعيد وبيعدي جنبك */
    var cp = clamp((sp - .1) / .9), q = -0.9 + cp * (N + .5);
    var rtl = document.documentElement.dir === "rtl";
    for (var j = 0; j < N; j++) {
      var c = cards[j], f2 = q - j;
      var side = (j % 2 === 0 ? -1 : 1) * (rtl ? -1 : 1);
      var z = f2 * 1100 - 800;
      var spread = .2 + Math.max(0, f2 - .3) * .25;
      var x = side * vw * spread * (vw < 700 ? .25 : 1);
      var yy = side * -vh * .05 + f2 * -10;
      var near = clamp(1 - Math.max(0, f2));
      var op = ease(clamp((f2 + 1.3) / .9)) * (j === N - 1 ? 1 : 1 - clamp((f2 - .75) / .4));
      c.style.transform = "translate3d(-50%,-50%,0) translate3d(" + x + "px," + yy + "px," + z + "px) rotateY(" + (side * -14 * near) + "deg) rotateZ(" + (side * 2.5 * near) + "deg)";
      c.style.opacity = op;
      c.style.pointerEvents = op > .6 ? "auto" : "none";
      c.style.zIndex = String(Math.round(z + 2000));
    }

    gauge.style.transform = "scaleY(" + sp + ")";
    drawWarp();
    requestAnimationFrame(frame);
  }

  addEventListener("pointermove", function (e) { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
})();
