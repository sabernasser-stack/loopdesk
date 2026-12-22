/* ==========================================================================
   Loopdesk — demo interactions
   Mobile menu, billing toggle, email capture, reveal-on-scroll.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* --- mobile menu -------------------------------------------------------- */
  var toggle = $(".nav-toggle");
  var menu = $("#mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --- pricing period toggle ---------------------------------------------- */
  var periodButtons = $$(".toggle-btn");
  var amounts = $$(".amount");
  periodButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var period = btn.dataset.period;
      periodButtons.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      amounts.forEach(function (el) {
        var value = el.dataset[period];
        if (value) el.textContent = "$" + value;
      });
    });
  });

  /* --- email capture ------------------------------------------------------ */
  var form = $("#cta-form");
  var message = $("#cta-msg");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = $("#work-email");
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      input.classList.toggle("invalid", !valid);
      if (!valid) {
        message.className = "cta-msg err";
        message.textContent = "Enter a valid work email, e.g. you@company.com";
        input.focus();
        return;
      }
      message.className = "cta-msg ok";
      message.textContent = "Thanks — this is a demo, so nothing was submitted. In production this would create your workspace.";
      form.reset();
    });
  }

  /* --- reveal ------------------------------------------------------------- */
  var targets = $$(".section-head, .feature, .price-card, .how-card, blockquote, details, .app-preview");
  targets.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }
})();
