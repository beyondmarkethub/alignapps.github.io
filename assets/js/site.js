/* ==========================================================================
   Align Apps — Lightweight Client Enhancements
   - Mobile menu toggle
   - FAQ accordion
   - Support page app selector
   - Dynamic copyright year
   ========================================================================== */

(function () {
  // 1. Dynamic footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // 2. Mobile navigation drawer
  var menuBtn = document.querySelector(".menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("open", !expanded);
    });
  }

  // 3. FAQ accordion
  document.querySelectorAll(".faq-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      var icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });

  // 4. Support page app filter / selector
  var appSelect = document.getElementById("support-app-select");
  if (appSelect) {
    var panels = document.querySelectorAll("[data-support-app]");
    var updateSupportPanel = function () {
      var val = appSelect.value;
      panels.forEach(function (panel) {
        panel.style.display = val === "all" || panel.getAttribute("data-support-app") === val ? "" : "none";
      });
    };
    appSelect.addEventListener("change", updateSupportPanel);
    updateSupportPanel();
  }
})();
