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
  }
  // Phone menu: the hamburger toggles a dropdown with the section links.
  var menuButton = nav.querySelector(".ahnav-menu");
  function setMenu(open) {
    if (!menuButton) return;
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", i18n.t(open ? "Close menu" : "Open menu"));
    if (open) requestAnimationFrame(placeIndicator);
  }
  if (menuButton) {
    menuButton.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    links.forEach(function (link) { link.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("pointerdown", function (e) { if (nav.classList.contains("is-open") && !nav.contains(e.target)) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuButton.focus(); } });
    window.addEventListener("scroll", function () { if (nav.classList.contains("is-open")) setMenu(false); }, { passive: true });
    window.addEventListener("resize", function () { if (window.innerWidth > 600) setMenu(false); }, { passive: true });
  }
  function syncLanguageControl() {
    var language = i18n.getLanguage();
    languageButton.textContent = language === "en" ? "AR" : "EN";
    languageButton.setAttribute("aria-label", i18n.t(language === "en" ? "Switch to Arabic" : "Switch to English"));
    languageButton.setAttribute("aria-pressed", language === "ar" ? "true" : "false");
    if (menuButton) menuButton.setAttribute("aria-label", i18n.t(nav.classList.contains("is-open") ? "Close menu" : "Open menu"));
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