(function () {
  "use strict";
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  function updateThemeLabel() {
    var dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-label", dark ? "Açık temaya geç" : "Koyu temaya geç");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#141a18" : "#f7f5ef");
  }
  toggle.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("uygulamalar-theme", next); } catch (e) {}
    updateThemeLabel();
  });
  updateThemeLabel();
})();
