/* Minimal enhancements: scroll-reveal + Save-as-PDF button.
   Everything degrades gracefully if JS is disabled. */
(function () {
  "use strict";

  // Mark JS as active so CSS can enable the fade-in (content stays visible without JS).
  document.documentElement.classList.add("js");

  // Save as PDF -> opens the browser print dialog (Save as PDF).
  var btn = document.getElementById("pdfBtn");
  if (btn) {
    btn.addEventListener("click", function () { window.print(); });
  }

  // Reveal sections on scroll (respects reduced-motion).
  var reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (el) { io.observe(el); });

  function revealAll() { items.forEach(function (el) { el.classList.add("is-visible"); }); }

  // Make sure everything is visible before printing.
  window.addEventListener("beforeprint", revealAll);

  // Safety net: never leave content hidden if the observer doesn't fire.
  window.addEventListener("load", function () { setTimeout(revealAll, 1800); });
})();
