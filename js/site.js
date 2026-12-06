(function () {
  var KEY = "zied-lasram-lang";

  var TITLES = {
    home: {
      fr: "Zied Lasram — Artiste contemporain",
      en: "Zied Lasram — Contemporary artist"
    },
    archive: {
      fr: "Expositions et presse — Zied Lasram",
      en: "Exhibitions and Press — Zied Lasram"
    },
    missing: {
      fr: "Page introuvable — Zied Lasram",
      en: "Page not found — Zied Lasram"
    }
  };

  var DESCRIPTIONS = {
    home: {
      fr: "Site de Zied Lasram, artiste contemporain tunisien. Œuvres, exposition en cours et contact.",
      en: "Website of Zied Lasram, Tunisian contemporary artist. Works, current exhibition and contact."
    },
    archive: {
      fr: "Biographie documentée, expositions, projets et sources de presse de Zied Lasram.",
      en: "Documented biography, exhibitions, projects and press sources for Zied Lasram."
    },
    missing: {
      fr: "Cette page n’existe pas sur le site de Zied Lasram.",
      en: "This page does not exist on the website of Zied Lasram."
    }
  };

  function currentLang() {
    return document.documentElement.lang === "en" ? "en" : "fr";
  }

  function pageId() {
    return document.body.getAttribute("data-page") || "home";
  }

  function setPressed(lang) {
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
  }

  function captionFor(item, lang) {
    if (!item.caption) return "";
    return item.caption[lang] || item.caption.fr || "";
  }

  function paintMeta(figure, item, lang) {
    var meta = figure.querySelector(".frame__meta");
    if (!meta) return;
    var caption = captionFor(item, lang);
    var credit = item.credit || "";
    meta.textContent = "";
    if (!caption && !credit) {
      meta.hidden = true;
      return;
    }
    meta.hidden = false;
    if (caption) {
      var cap = document.createElement("span");
      cap.className = "frame__caption";
      cap.textContent = caption;
      meta.appendChild(cap);
    }
    if (credit) {
      var line = document.createElement("span");
      line.className = "frame__credit";
      line.textContent = credit;
      meta.appendChild(line);
    }
  }

  function applyLanguage(lang) {
    if (lang !== "en" && lang !== "fr") lang = "fr";
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
    try {
      localStorage.setItem(KEY, lang);
    } catch (error) {
      /* Storage can be blocked. The choice still applies to this page. */
    }
    var titles = TITLES[pageId()] || TITLES.home;
    document.title = titles[lang];
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", (DESCRIPTIONS[pageId()] || DESCRIPTIONS.home)[lang]);
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", titles[lang]);
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", (DESCRIPTIONS[pageId()] || DESCRIPTIONS.home)[lang]);
    }
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_GB" : "fr_FR");
    setPressed(lang);
    if (!window.IMAGE_CATALOG) return;
    document.querySelectorAll(".frame.is-ready").forEach(function (figure) {
      var item = window.IMAGE_CATALOG[figure.getAttribute("data-image")];
      if (!item) return;
      var img = figure.querySelector("img");
      if (img) img.alt = (item.alt && (item.alt[lang] || item.alt.fr)) || "";
      paintMeta(figure, item, lang);
    });
  }

  function ensureMedia(figure) {
    var media = figure.querySelector(".frame__media");
    if (!media) {
      media = document.createElement("div");
      media.className = "frame__media";
      figure.prepend(media);
    }
    var img = media.querySelector("img");
    if (!img) {
      img = document.createElement("img");
      img.alt = "";
      media.appendChild(img);
    }
    var meta = figure.querySelector(".frame__meta");
    if (!meta) {
      meta = document.createElement("figcaption");
      meta.className = "frame__meta";
      meta.hidden = true;
      figure.appendChild(meta);
    }
    return img;
  }

  function mountImages() {
    if (!window.IMAGE_CATALOG) return;
    document.querySelectorAll("[data-image]").forEach(function (figure) {
      var id = figure.getAttribute("data-image");
      var item = window.IMAGE_CATALOG[id];
      if (!item || !item.src) {
        if (!figure.classList.contains("is-awaiting")) figure.remove();
        return;
      }
      var img = ensureMedia(figure);
      var address = encodeURI(item.src);
      img.decoding = "async";
      img.loading = id === "hero" ? "eager" : "lazy";
      if (id === "hero") img.setAttribute("fetchpriority", "high");
      var probe = new Image();
      probe.onload = function () {
        img.src = address;
        img.width = probe.naturalWidth;
        img.height = probe.naturalHeight;
        img.alt = (item.alt && (item.alt[currentLang()] || item.alt.fr)) || "";
        figure.classList.remove("is-awaiting");
        figure.classList.add("is-ready");
        if (item.zoom) figure.classList.add("can-zoom");
        paintMeta(figure, item, currentLang());
        if (id === "hero") publishHero(address);
      };
      probe.onerror = function () {
        if (item.required) figure.classList.add("is-awaiting");
        else figure.remove();
      };
      probe.src = address;
    });
  }

  function publishHero(src) {
    var image = document.querySelector('meta[property="og:image"]');
    if (!image) {
      image = document.createElement("meta");
      image.setAttribute("property", "og:image");
      document.head.appendChild(image);
    }
    image.setAttribute("content", new URL(src, window.location.href).href);
    var card = document.querySelector('meta[name="twitter:card"]');
    if (card) card.setAttribute("content", "summary_large_image");
  }

  function bindLanguage() {
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-set-lang"));
      });
    });
  }

  function bindMenu() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (!header || !toggle) return;
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function markHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  applyLanguage(currentLang());
  bindLanguage();
  bindMenu();
  markHeader();
  mountImages();
})();
