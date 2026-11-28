/* DG Barbearia — interações da página (sem dependências) */
(function () {
  "use strict";

  var doc = document;
  var header = doc.getElementById("header");
  var menuToggle = doc.getElementById("menuToggle");
  var nav = doc.getElementById("nav");
  var fab = doc.getElementById("fab");
  var lightbox = doc.getElementById("lightbox");
  var lightboxImg = doc.getElementById("lightboxImg");
  var lightboxClose = doc.getElementById("lightboxClose");
  var year = doc.getElementById("year");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = String(new Date().getFullYear());

  /* Header com estado ao rolar */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (fab) fab.classList.toggle("is-visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  function setMenu(open) {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    doc.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
      if (event.key === "Tab" && menuToggle.getAttribute("aria-expanded") === "true") {
        var focusables = nav.querySelectorAll("a");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* Rolagem interna: somente via JS, sem fragmento na URL */
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.classList.contains("skip-link")) return;
    var href = link.getAttribute("href");
    if (!href || href === "#") return;
    var target = doc.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    if (menuToggle && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  });

  /* Abas de avaliação */
  var tabs = Array.prototype.slice.call(doc.querySelectorAll(".tab"));
  var panel = doc.getElementById("reviewsPanel");
  var reviews = panel ? Array.prototype.slice.call(panel.querySelectorAll(".review")) : [];
  var empty = doc.getElementById("reviewsEmpty");

  function activateTab(tab, focus) {
    tabs.forEach(function (item) {
      var active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });

    var filter = tab.getAttribute("data-filter");
    var visible = 0;

    reviews.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(" ");
      var show = filter === "todas" || tags.indexOf(filter) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (panel) panel.setAttribute("aria-labelledby", tab.id);
    if (empty) empty.hidden = visible !== 0;

    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { activateTab(tab, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        activateTab(next, true);
      }
    });
  });

  /* Reveal on scroll */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach(function (item) { observer.observe(item); });
  }

  /* Lightbox da galeria */
  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    doc.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
    doc.body.style.overflow = "";
  }

  Array.prototype.forEach.call(doc.querySelectorAll(".gallery__item"), function (button) {
    button.addEventListener("click", function () {
      var img = button.querySelector("img");
      openLightbox(button.getAttribute("data-full"), img ? img.alt : "");
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
    });
    lightbox.addEventListener("close", function () { doc.body.style.overflow = ""; });
  }
})();