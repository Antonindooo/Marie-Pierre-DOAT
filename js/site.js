/* Marie-Pierre DOAT — petits comportements du site (sans dépendance) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  /* En-tête : ombre légère après défilement */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu sur téléphone */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");
  if (toggle && nav) {
    var icon = toggle.querySelector("i");
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      if (icon) icon.className = open ? "bi bi-x-lg" : "bi bi-list";
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) {
      if (m.matches) setOpen(false);
    });
  }

  /* Onglets accessibles (page « Mon approche ») */
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    /* Lien direct vers un onglet : mon_approche.html#pour-qui */
    var wanted = location.hash && document.getElementById("tab-" + location.hash.slice(1));
    if (wanted && tabs.indexOf(wanted) !== -1) {
      select(wanted, false);
      window.addEventListener("load", function () {
        setTimeout(function () { root.scrollIntoView({ block: "start" }); }, 0);
      });
    }
  });

  /* Avis patients : les plus longs sont repliés sur téléphone, avec « Lire la suite » */
  document.querySelectorAll(".review blockquote").forEach(function (quote) {
    if (quote.textContent.length < 300) return;
    var review = quote.closest(".review");
    review.classList.add("is-long");
    if (!quote.id) quote.id = "avis-" + Math.random().toString(36).slice(2, 8);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "review-more";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", quote.id);
    btn.textContent = "Lire la suite";
    btn.addEventListener("click", function () {
      var open = review.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Réduire" : "Lire la suite";
    });
    quote.insertAdjacentElement("afterend", btn);
  });

  /* Année du pied de page */
  var year = document.getElementById("annee");
  if (year) year.textContent = String(new Date().getFullYear());
})();
