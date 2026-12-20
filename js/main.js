/* =========================================================
   إزهلها بارتي — main.js
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- الهيدر: يصغر لما تنزل في الصفحة ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- قائمة الموبايل ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    menu.classList.toggle("is-open", open);
  }
  burger.addEventListener("click", function () {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  /* ---------- الـHero: سلايدر تلقائي ---------- */
  var SLIDE_MS = 6000;
  var hero = document.querySelector(".hero");
  if (hero) initHero();
  function initHero() {
  var slides = hero.querySelectorAll(".hero__slide");
  var dots = hero.querySelectorAll(".hero__dot");
  var current = 0;
  var timer = null;
  var paused = false;
  var remaining = SLIDE_MS;
  var startedAt = 0;

  hero.style.setProperty("--slide-ms", SLIDE_MS + "ms");

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) {
      var active = n === current;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-hidden", String(!active));
      s.querySelectorAll("a").forEach(function (a) { a.tabIndex = active ? 0 : -1; });
    });
    dots.forEach(function (d, n) {
      d.classList.toggle("is-active", n === current);
      d.setAttribute("aria-current", String(n === current));
      // إعادة تشغيل شريط التقدم
      var bar = d.querySelector("span");
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    });
    remaining = SLIDE_MS;
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    if (paused || reduceMotion) return;
    startedAt = Date.now();
    timer = setTimeout(function () { show(current + 1); }, remaining);
  }

  function pause() {
    if (paused) return;
    paused = true;
    hero.classList.add("is-paused");
    clearTimeout(timer);
    remaining = Math.max(0, remaining - (Date.now() - startedAt));
  }
  function resume() {
    if (!paused) return;
    paused = false;
    hero.classList.remove("is-paused");
    schedule();
  }

  dots.forEach(function (d, n) {
    d.addEventListener("click", function () { show(n); });
  });
  hero.addEventListener("mouseenter", pause);
  hero.addEventListener("mouseleave", resume);
  hero.addEventListener("focusin", pause);
  hero.addEventListener("focusout", resume);
  document.addEventListener("visibilitychange", function () {
    document.hidden ? pause() : resume();
  });
  show(0);
  }

  /* ---------- حقل التاريخ ---------- */
  var dateInput = document.getElementById("date-input");
  if (dateInput) {
  dateInput.addEventListener("focus", function () {
    dateInput.type = "date";
    try { dateInput.showPicker && dateInput.showPicker(); } catch (e) { /* بعض المتصفحات بترفض */ }
  });
  dateInput.addEventListener("blur", function () {
    if (!dateInput.value) dateInput.type = "text";
  });
  }
  // في الصفحة الرئيسية: البحث يودّي لصفحة استكشف الخدمات
  var homeForm = document.getElementById("search-form");
  if (homeForm && !document.getElementById("listing")) {
    homeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = { q: homeForm.elements.service.value.trim(), city: homeForm.elements.city.value };
      try { sessionStorage.setItem("ezhalha-search", JSON.stringify(data)); } catch (err) { /* مش مهم */ }
      location.href = "services.html";
    });
  }

  /* ---------- ظهور العناصر مع السكرول ---------- */
  var STAGGER_MS = 80;
  document.querySelectorAll(".stagger").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.transitionDelay = (50 + i * STAGGER_MS) + "ms";
    });
  });

  function reveal(el) {
    el.classList.add("is-visible");
    if (el.classList.contains("stagger")) {
      var total = 700 + el.children.length * STAGGER_MS;
      setTimeout(function () { el.classList.add("is-done"); }, total);
    }
  }

  var targets = document.querySelectorAll(".reveal, .stagger");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    targets.forEach(function (el) { el.classList.add("is-visible", "is-done"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- الأسئلة الشائعة (Accordion) ---------- */
  var items = document.querySelectorAll(".faq-item");
  items.forEach(function (item) {
    var btn = item.querySelector(".faq-item__q");
    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("is-open");
      items.forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
