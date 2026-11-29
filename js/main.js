/* MASAM GROUP GmbH — Interaktionen */
(function () {
  "use strict";

  /* Mobile Navigation */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("hauptnavigation");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
      document.body.classList.toggle("menu-open", open);
    });
  }

  /* Untermenü Leistungen */
  document.querySelectorAll(".has-sub").forEach(function (item) {
    var btn = item.querySelector(".sub-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!item.contains(e.target) && window.innerWidth > 1000) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-sub.open").forEach(function (i) {
      i.classList.remove("open");
      var b = i.querySelector(".sub-toggle");
      if (b) { b.setAttribute("aria-expanded", "false"); b.focus(); }
    });
  });

  /* Referenzen: Filter */
  var filterBtns = document.querySelectorAll(".filters button");
  var items = document.querySelectorAll(".gallery figure");
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      filterBtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      items.forEach(function (it) {
        it.hidden = !(f === "alle" || it.getAttribute("data-cat") === f);
      });
    });
  });

  /* Referenzen: Lightbox */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("p");
    var current = 0;
    var lastFocus = null;
    var visible = function () {
      return Array.prototype.filter.call(items, function (i) { return !i.hidden; });
    };
    var show = function (idx) {
      var list = visible();
      if (!list.length) return;
      current = (idx + list.length) % list.length;
      var img = list[current].querySelector("img");
      lbImg.src = img.getAttribute("data-full") || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
    };
    var open = function (fig) {
      lastFocus = document.activeElement;
      show(visible().indexOf(fig));
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    };
    var close = function () {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };
    items.forEach(function (fig) {
      var b = fig.querySelector("button");
      if (b) b.addEventListener("click", function () { open(fig); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* Jahr im Footer */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
