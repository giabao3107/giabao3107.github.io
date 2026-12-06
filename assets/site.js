/* ==========================================================================
   Site controller — patterns adapted from Khanh Quoc Tran's academic homepage
   (khanhtq29vn.github.io, MIT License). No frameworks, no external requests.
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const body = document.body;
  const STORAGE_KEY = "nlgb_theme";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ------------------------------------------------------ Live announcements */

  const liveRegion = document.createElement("div");
  liveRegion.className = "sr-only";
  liveRegion.setAttribute("role", "status");
  liveRegion.setAttribute("aria-live", "polite");
  liveRegion.setAttribute("aria-atomic", "true");
  body.appendChild(liveRegion);

  let announceTimer = 0;

  function announce(message, delay = 180) {
    window.clearTimeout(announceTimer);
    announceTimer = window.setTimeout(() => {
      liveRegion.textContent = "";
      window.requestAnimationFrame(() => {
        liveRegion.textContent = message;
      });
    }, delay);
  }

  /* ---------------------------------------------------------------- Toast */

  const toast = $("#toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function copyText(text, message) {
    const done = () => showToast(message || "Copied to clipboard");

    const fallback = () => {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        done();
      } catch (error) {
        showToast("Copy failed — please select the text manually");
      }
      area.remove();
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  /* ---------------------------------------------------------------- Theme */

  const themeToggle = $("[data-theme-toggle]");

  function syncThemeButton() {
    if (!themeToggle) return;
    const isDark = root.classList.contains("dark");
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
    themeToggle.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  function setTheme(isDark) {
    root.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch (error) {
      /* Storage may be unavailable; the current page still updates. */
    }
    syncThemeButton();
  }

  if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener("click", () => {
      setTheme(!root.classList.contains("dark"));
    });
  }

  /* --------------------------------------------------------- Email copying */

  $$("[data-copy-email]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      copyText(link.dataset.copyEmail, "Copied email: " + link.dataset.copyEmail);
    });
  });

  /* ------------------------------------------------------------ Site index */

  const SITE_INDEX = [
    {
      title: "About — Nguyen Luong Gia Bao",
      sub: "Biography, research directions, and education",
      url: "index.html",
    },
    {
      title: "Education — B.Sc. in Financial Technology",
      sub: "University of Economics and Law, VNU-HCM · 2023–2027",
      url: "index.html#education",
    },
    {
      title: "Research directions",
      sub: "Asset pricing, financial engineering, market design",
      url: "index.html#research",
    },
    {
      title: "Selected publications",
      sub: "Journal articles on margin cuts, uncertainty, and graph portfolios",
      url: "index.html#selected-publications",
    },
    {
      title: "Publications — all peer-reviewed work",
      sub: "3 journal articles and 5 conference papers",
      url: "publications.html",
    },
    {
      title: "Impact of Margin Cuts on Stock Returns and Trading Value",
      sub: "Journal of Economics and Finance (ESCI Q2, IF 1.7) · 2026",
      url: "publications.html#pub-j1-title",
    },
    {
      title: "World Uncertainty and the Marginal Value of Cash",
      sub: "International Journal of Economics and Business Research (Scopus Q4) · 2026",
      url: "publications.html#pub-j2-title",
    },
    {
      title: "State-Dependent Graph Portfolio Optimization",
      sub: "International Journal of Computational Economics and Econometrics (ESCI Q4, IF 0.5) · 2027",
      url: "publications.html#pub-j3-title",
    },
    {
      title: "Market-Relative Temporal Representations for Cross-Sectional Equity Ranking",
      sub: "VICIF 2026 · Conference paper",
      url: "publications.html#pub-c1-title",
    },
    {
      title: "World Uncertainty and the Marginal Value of Cash (VEAM 2026)",
      sub: "7th Vietnam Economist Annual Meeting · Conference paper",
      url: "publications.html#pub-c2-title",
    },
    {
      title: "State-Dependent Graph Portfolio Optimization (COMOSA 2026)",
      sub: "Conference on Optimization, Modeling, Simulation, and Analytics · Conference paper",
      url: "publications.html#pub-c3-title",
    },
    {
      title: "Financial Characteristics and Sector Context in Classifying Financial Report Fraud",
      sub: "Global Conference on Sustainability in Economics, Business and Law · 2025",
      url: "publications.html#pub-c4-title",
    },
    {
      title: "Beyond Predictive Fit: Evaluating Regime Stability in Symbolic Equity Factors",
      sub: "International Conference on Digital Transformation and Language in Business and Economics · 2026",
      url: "publications.html#pub-c5-title",
    },
    {
      title: "Experience — research and industry",
      sub: "51Labs, NYCU, Miquant, Lumination, and Vikki Digital Bank",
      url: "experience.html",
    },
    {
      title: "Research experience",
      sub: "51Labs and National Yang Ming Chiao Tung University",
      url: "experience.html#research-experience",
    },
    {
      title: "Industry experience",
      sub: "Miquant, Lumination, and Vikki Digital Bank",
      url: "experience.html#industry-experience",
    },
    {
      title: "Honors & Skills",
      sub: "Awards, recognition, and technical capabilities",
      url: "honors.html",
    },
    {
      title: "Honors and awards",
      sub: "WorldQuant BRAIN, UEL, and competition recognition",
      url: "honors.html#honors",
    },
    {
      title: "Technical skills",
      sub: "Programming, machine learning, quantitative finance, tools, languages",
      url: "honors.html#skills",
    },
    {
      title: "Curriculum vitae (PDF)",
      sub: "Download the current CV",
      url: "assets/Gia-Bao-Nguyen-CV.pdf",
    },
  ];

  /* --------------------------------------------------------- Search dialog */

  const searchDialog = $("#searchDialog");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  const searchOpeners = $$("[data-search-open]");
  let searchReturnFocus = null;

  function renderSearchResults(query, announceChange = false) {
    if (!searchResults) return;
    const needle = query.trim().toLowerCase();
    const matches = SITE_INDEX.filter((item) => {
      const haystack = (item.title + " " + item.sub).toLowerCase();
      return !needle || haystack.includes(needle);
    }).slice(0, 12);

    searchResults.replaceChildren();

    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "No matching pages, publications, or sections.";
      searchResults.appendChild(empty);
      if (announceChange) announce("No matching results.");
      return;
    }

    matches.forEach((item) => {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = item.url;

      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = item.title;

      const sub = document.createElement("span");
      sub.className = "search-result-sub";
      sub.textContent = item.sub;

      link.append(title, sub);
      link.addEventListener("click", () => {
        searchReturnFocus = null;
        closeSearch();
      });
      searchResults.appendChild(link);
    });

    if (announceChange) {
      announce(matches.length === 1 ? "1 matching result." : matches.length + " matching results.");
    }
  }

  function openSearch() {
    if (!searchDialog || !searchInput) return;
    searchReturnFocus = document.activeElement;
    searchDialog.hidden = false;
    body.classList.add("modal-open");
    searchOpeners.forEach((button) => button.setAttribute("aria-expanded", "true"));
    searchInput.value = "";
    renderSearchResults("");
    window.setTimeout(() => {
      if (!searchDialog.hidden) searchInput.focus();
    }, 20);
  }

  function closeSearch() {
    if (!searchDialog || searchDialog.hidden) return;
    searchDialog.hidden = true;
    body.classList.remove("modal-open");
    searchOpeners.forEach((button) => button.setAttribute("aria-expanded", "false"));
    const returnTarget = searchReturnFocus;
    searchReturnFocus = null;
    if (returnTarget && typeof returnTarget.focus === "function" && returnTarget.isConnected) {
      returnTarget.focus();
    }
  }

  function trapSearchFocus(event) {
    if (event.key !== "Tab" || !searchDialog || searchDialog.hidden) return;
    const focusable = $$(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      searchDialog,
    ).filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !searchDialog.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  searchOpeners.forEach((button) => {
    button.addEventListener("click", openSearch);
  });

  if (searchDialog && searchInput) {
    searchDialog.addEventListener("click", (event) => {
      if (event.target === searchDialog) closeSearch();
    });
    searchInput.addEventListener("input", () => {
      renderSearchResults(searchInput.value, true);
    });
  }

  const searchCloseButtons = $$("[data-search-close]");
  searchCloseButtons.forEach((button) => button.addEventListener("click", closeSearch));

  /* ------------------------------------------------------- Abstract drawers */

  const abstractButtons = $$("[data-abstract-toggle]").filter((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    return Boolean(panel);
  });

  function setAbstractState(button, open) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide abstract" : "Abstract";
    panel.hidden = !open;
  }

  abstractButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setAbstractState(button, button.getAttribute("aria-expanded") !== "true");
    });
  });

  function decodeHashId() {
    const hash = window.location.hash;
    if (!hash || hash === "#") return "";

    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch (error) {
      /* Keep the raw fragment if it is not valid percent-encoding. */
    }
    return id;
  }

  function ensurePublicationTargetVisible(target) {
    const unit = target.closest("[data-pub-item], .pub-year-group, .pub-group");
    if (!unit) return;

    const hiddenByFilter =
      unit.hidden ||
      Boolean(unit.closest(".pub-group")?.hidden) ||
      Boolean(unit.closest(".pub-year-group")?.hidden);

    if (hiddenByFilter) resetPublicationFilter();
  }

  function openAbstractForTarget(target) {
    const panel =
      target.closest(".abstract-panel") ||
      target.closest("[data-pub-item]")?.querySelector(".abstract-panel");
    if (!panel) return;

    const button = abstractButtons.find(
      (candidate) => candidate.getAttribute("aria-controls") === panel.id,
    );

    if (button) {
      if (button.getAttribute("aria-expanded") !== "true" || panel.hidden) {
        setAbstractState(button, true);
      }
    } else {
      panel.hidden = false;
    }
  }

  function revealHashTarget() {
    const id = decodeHashId();
    if (!id) return;

    const target = document.getElementById(id);
    if (!target) return;

    ensurePublicationTargetVisible(target);
    openAbstractForTarget(target);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: "start" });
      });
    });
  }

  /* ------------------------------------------------------ Publication filter */

  const publicationFilter = $("#pubFilter");
  const publicationPills = $$("[data-pub-filter]");
  const publicationItems = $$("[data-pub-item]");
  let activePublicationType = "all";

  function applyPublicationFilter(announceChange = false) {
    const query = publicationFilter ? publicationFilter.value.trim().toLowerCase() : "";
    let visible = 0;

    publicationItems.forEach((item) => {
      const typeMatches =
        activePublicationType === "all" || item.dataset.pubType === activePublicationType;
      const queryMatches = !query || item.textContent.toLowerCase().includes(query);
      const show = typeMatches && queryMatches;
      item.hidden = !show;
      if (show) visible += 1;
    });

    $$(".pub-year-group").forEach((group) => {
      group.hidden = !group.querySelector("[data-pub-item]:not([hidden])");
    });

    $$(".pub-group").forEach((group) => {
      group.hidden = !group.querySelector("[data-pub-item]:not([hidden])");
    });

    const empty = $("#pubFilterEmpty");
    if (empty) empty.hidden = visible !== 0;

    if (announceChange) {
      announce(
        visible === 0
          ? "No publications match this filter."
          : visible === 1
            ? "Showing 1 publication."
            : "Showing " + visible + " publications.",
      );
    }
  }

  function resetPublicationFilter(announceChange = false) {
    if (!publicationFilter && !publicationPills.length) return;
    activePublicationType = "all";
    if (publicationFilter) publicationFilter.value = "";
    publicationPills.forEach((pill) => {
      const active = pill.dataset.pubFilter === "all";
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
    applyPublicationFilter(announceChange);
  }

  if (publicationFilter || publicationPills.length) {
    publicationPills.forEach((button) => {
      button.addEventListener("click", () => {
        activePublicationType = button.dataset.pubFilter || "all";
        publicationPills.forEach((pill) => {
          const active = pill === button;
          pill.classList.toggle("is-active", active);
          pill.setAttribute("aria-pressed", String(active));
        });
        applyPublicationFilter(true);
      });
    });

    if (publicationFilter) {
      publicationFilter.addEventListener("input", () => {
        applyPublicationFilter(true);
      });
    }

    applyPublicationFilter();
  }

  revealHashTarget();
  window.addEventListener("hashchange", revealHashTarget);
  window.addEventListener("load", revealHashTarget, { once: true });

  /* ------------------------------------------------------------- Utilities */

  $$("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  $$('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  /* Keep old single-page section URLs working after the move to separate pages. */
  const legacyRoutes = {
    "#publications": "publications.html#publications",
    "#publications-title": "publications.html#publications",
    "#journals": "publications.html#journals",
    "#conferences": "publications.html#conferences",
    "#experience": "experience.html#experience",
    "#experience-title": "experience.html#experience",
    "#research-experience": "experience.html#research-experience",
    "#industry-experience": "experience.html#industry-experience",
    "#honors": "honors.html#honors",
    "#honors-title": "honors.html#honors",
    "#skills": "honors.html#skills",
    "#skills-title": "honors.html#skills",
  };

  function routeLegacyHash() {
    if (body.dataset.legacyAnchors !== "true") return;
    const hash = window.location.hash.toLowerCase();
    const target = legacyRoutes[hash];
    if (target) {
      window.location.replace(target);
    } else if (hash.startsWith("#pub-") || hash.startsWith("#abstract")) {
      window.location.replace("publications.html" + hash);
    }
  }

  routeLegacyHash();
  window.addEventListener("hashchange", routeLegacyHash);

  /* Re-reconcile a same-page hash link even when the fragment does not change. */
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
    if (!url.hash || url.hash !== window.location.hash) return;

    window.setTimeout(revealHashTarget, 0);
  });

  /* ------------------------------------------------------- Keyboard access */

  document.addEventListener("keydown", (event) => {
    if (searchDialog && !searchDialog.hidden && event.key === "Tab") {
      trapSearchFocus(event);
      return;
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchDialog && searchDialog.hidden) openSearch();
      return;
    }

    if (event.key === "Escape" && searchDialog && !searchDialog.hidden) {
      event.preventDefault();
      closeSearch();
    }
  });
})();
