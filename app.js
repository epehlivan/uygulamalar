(function () {
  "use strict";
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var search = document.getElementById("search");
  var filters = Array.from(document.querySelectorAll(".filter"));
  var items = Array.from(document.querySelectorAll(".item"));
  var empty = document.getElementById("empty");
  var status = document.getElementById("status");
  var category = "all";

  function normalize(value) {
    return value.toLocaleLowerCase("tr-TR").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "");
  }

  var indexed = items.map(function (item) {
    var title = item.querySelector("h2").textContent;
    var alias = item.querySelector(".alias");
    var badge = item.querySelector(".badge").textContent;
    var desc = item.querySelector(".card-body > p").textContent;
    return { item: item, text: normalize([title, alias ? alias.textContent : "", badge, desc].join(" ")) };
  });

  function applyFilters() {
    var terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    var count = 0;
    indexed.forEach(function (entry) {
      var visible = (category === "all" || entry.item.dataset.category === category) &&
        terms.every(function (term) { return entry.text.includes(term); });
      entry.item.hidden = !visible;
      if (visible) count++;
    });
    empty.hidden = count !== 0;
    status.textContent = count + " uygulama gösteriliyor.";
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      category = button.dataset.filter;
      filters.forEach(function (other) { other.setAttribute("aria-pressed", String(other === button)); });
      applyFilters();
    });
  });
  search.addEventListener("input", applyFilters);
  document.getElementById("reset").addEventListener("click", function () {
    search.value = "";
    filters[0].click();
    search.focus();
  });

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
