/* ============================================================
   First Unit Pictures — app.js
   No dependencies. ~3kb. Everything degrades gracefully.
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- nav state ---------- */
  var nav = document.getElementById("nav");
  var lastState = null;
  function onScroll() {
    var stuck = window.scrollY > 24;
    if (stuck !== lastState) {
      nav.classList.toggle("is-stuck", stuck);
      lastState = stuck;
    }
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct.toFixed(2) + "%";
  }
  var bar = document.querySelector(".scrollbar i");
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      menu.hidden = open;
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.hidden = true;
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- counters ---------- */
  function runCounter(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = target + suffix; return; }
    var start = performance.now();
    var dur = 1500;
    (function tick(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- card spotlight ---------- */
  document.querySelectorAll(".spot").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- project type segmented control ---------- */
  var type = "Feature film";
  document.querySelectorAll(".seg__opt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".seg__opt").forEach(function (b) {
        b.classList.remove("is-on");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-on");
      btn.setAttribute("aria-pressed", "true");
      type = btn.getAttribute("data-type");
    });
    btn.setAttribute("aria-pressed", btn.classList.contains("is-on") ? "true" : "false");
  });

  /* ---------- brief form -> mail client ---------- */
  var form = document.getElementById("brief");
  var field = document.getElementById("briefText");
  var note = document.getElementById("briefNote");
  var EMAIL = "info@firstunit.pictures";

  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var body = field.value.trim();
    if (!body) {
      note.textContent = "Add a line or two about the project first.";
      field.focus();
      return;
    }
    var subject = "Project enquiry — " + type;
    var href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body + "\n\n—\nSent from firstunit.pictures");
    note.textContent = "Opening your mail client…";
    window.location.href = href;
  });

  /* ---------- attach button ---------- */
  var attachBtn = document.getElementById("attachBtn");
  if (attachBtn) attachBtn.addEventListener("click", function () {
    window.location.href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("Material for review — First Unit Pictures") +
      "&body=" + encodeURIComponent("Please attach your script, deck or reference reel to this email.\n\n");
  });

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
