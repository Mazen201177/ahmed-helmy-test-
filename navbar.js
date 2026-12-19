// Navbar behavior stays in sync with the shared site-wide language state.
(function () {
  var nav = document.querySelector("nav.ahnav");
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll(".ahnav-link"));
  var indicator = nav.querySelector(".ahnav-indicator");
  var languageButton = nav.querySelector(".ahnav-language-button");
  var themeButton = nav.querySelector("#th");
  var i18n = window.siteI18n;
  var supportsMagnification = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function activeLink() { return links.find(function (link) { return link.classList.contains("on"); }) || links.find(function (link) { return link.getAttribute("aria-current") === "page"; }) || links[0]; }
  function placeIndicator() {
    var active = activeLink(); if (!active || !indicator) return;
    links.forEach(function (link) { if (link === active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current"); });
    indicator.style.left = active.offsetLeft + "px"; indicator.style.width = active.offsetWidth + "px"; indicator.style.top = active.offsetTop + "px"; indicator.style.height = active.offsetHeight + "px";
    centerActiveOnMobile(active);
  }
  // On phones the links row scrolls sideways; keep the active link centred in it.
  var mobileQuery = window.matchMedia("(max-width: 600px)");
  var strip = nav.querySelector(".ahnav-links");
  function centerActiveOnMobile(active) {
    if (!mobileQuery.matches || !strip || strip.scrollWidth <= strip.clientWidth) return;
    var s = strip.getBoundingClientRect(), a = active.getBoundingClientRect();
    var delta = (a.left + a.width / 2) - (s.left + s.width / 2);
    if (Math.abs(delta) > 1) strip.scrollBy({ left: delta, behavior: "smooth" });
  }
  function syncLanguageControl() {
    var language = i18n.getLanguage();
    languageButton.textContent = language === "en" ? "AR" : "EN";
    languageButton.setAttribute("aria-label", i18n.t(language === "en" ? "Switch to Arabic" : "Switch to English"));
    languageButton.setAttribute("aria-pressed", language === "ar" ? "true" : "false");
    requestAnimationFrame(placeIndicator);
  }
  languageButton.addEventListener("click", function () { i18n.setLanguage(i18n.getLanguage() === "en" ? "ar" : "en"); });
  i18n.subscribe(syncLanguageControl);
  links.forEach(function (link) { link.addEventListener("click", function () { links.forEach(function (item) { item.removeAttribute("aria-current"); item.classList.toggle("on", item === link); }); link.setAttribute("aria-current", "page"); requestAnimationFrame(placeIndicator); }); });
  window.addEventListener("resize", placeIndicator, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIndicator);
  var observer = new MutationObserver(placeIndicator); links.forEach(function (link) { observer.observe(link, { attributes: true, attributeFilter: ["class"] }); });
  if (supportsMagnification) {
    var group = nav.querySelector(".ahnav-links");
    group.addEventListener("pointermove", function (event) { links.forEach(function (link) { var rect = link.getBoundingClientRect(); var distance = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2)); var influence = Math.max(0, 1 - distance / 120); link.style.transform = "translateY(" + (-6 * influence).toFixed(2) + "px) scale(" + (1 + influence * .2).toFixed(3) + ")"; }); });
    group.addEventListener("pointerleave", function () { links.forEach(function (link) { link.style.removeProperty("transform"); }); });
  }
  function syncThemePressed() { themeButton.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark" ? "true" : "false"); }
  syncThemePressed(); requestAnimationFrame(syncThemePressed); themeButton.addEventListener("click", function () { requestAnimationFrame(syncThemePressed); }); syncLanguageControl();
}());