(function () {
  var saved = null;
  try { saved = localStorage.getItem("uygulamalar-theme"); } catch (e) {}
  var preferred = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = saved === "dark" || saved === "light" ? saved : preferred;
})();
