/* E.G.A.S. (Anushka) Bandara: portfolio interactions (no dependencies) */
(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile menu ---------- */
  var toggle = doc.querySelector(".nav__toggle");
  var menu = doc.getElementById("nav-menu");
  function closeMenu() {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { closeMenu(); toggle.focus(); } });

  /* ---------- nav shadow + back-to-top ---------- */
  var nav = doc.querySelector(".nav");
  var toTop = doc.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 8);
    toTop.classList.toggle("is-visible", y > 700);
    // at the very bottom the short contact section may never reach the spy band
    if (links && window.innerHeight + y >= doc.documentElement.scrollHeight - 4) {
      links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      var c = menu.querySelector('a[href="#contact"]');
      if (c) { c.classList.add("is-active"); c.setAttribute("aria-current", "true"); }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    doc.querySelector(".brand").focus({ preventScroll: true });
  });

  /* ---------- active section highlighting ---------- */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var extra = { academic: "experience", awards: "experience" }; // sections without their own nav entry
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        var key = map[id] ? id : extra[id];
        links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
        if (key && map[key]) { map[key].classList.add("is-active"); map[key].setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    doc.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = doc.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- category filters (publications, projects) ---------- */
  doc.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var name = group.getAttribute("data-filter-group");
    var target = doc.querySelector('[data-filter-target="' + name + '"]');
    var items = target.querySelectorAll("[data-cat]");
    group.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      group.querySelectorAll("button").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      items.forEach(function (it) {
        var cats = it.getAttribute("data-cat").split(" ");
        var show = f === "all" || cats.indexOf(f) !== -1;
        it.classList.toggle("is-hidden", !show);
        if (show) it.classList.add("is-in");
      });
    });
  });

  /* ---------- lightbox ---------- */
  var box = doc.querySelector(".lightbox");
  var boxImg = box.querySelector("img");
  var boxCap = box.querySelector("figcaption");
  var group = [], idx = 0, opener = null;
  function visibleLinks(scope) {
    return Array.prototype.slice.call(scope.querySelectorAll("a.lb")).filter(function (a) { return a.offsetParent !== null; });
  }
  function show(i) {
    idx = (i + group.length) % group.length;
    var a = group[idx];
    boxImg.src = a.getAttribute("href");
    var img = a.querySelector("img");
    boxImg.alt = img ? img.alt : "";
    boxCap.textContent = a.getAttribute("data-caption") || boxImg.alt;
    var multi = group.length > 1;
    box.querySelector(".lightbox__prev").hidden = !multi;
    box.querySelector(".lightbox__next").hidden = !multi;
  }
  doc.addEventListener("click", function (e) {
    var a = e.target.closest("a.lb");
    if (!a || typeof box.showModal !== "function") return; // fall back to opening the image
    e.preventDefault();
    opener = a;
    var scope = a.closest(".project, .gallery, .beyond") || doc;
    group = visibleLinks(scope);
    if (group.indexOf(a) === -1) group = [a];
    show(group.indexOf(a));
    box.showModal();
  });
  box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lightbox__prev").addEventListener("click", function () { show(idx - 1); });
  box.querySelector(".lightbox__next").addEventListener("click", function () { show(idx + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  box.addEventListener("close", function () { boxImg.src = ""; if (opener) opener.focus(); });

  /* ---------- footer year ---------- */
  var yr = doc.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
