/*
 * assets/js/chrome.js — the shared page chrome: staleness banner, navigation and footer.
 *
 * Every page calls renderChrome() once. The banner is rendered first, in the normal document
 * flow above the page heading, so keyboard users reach it and screen readers read it in order.
 * It has no close control by design (plan A3): the whole point is that it cannot be dismissed
 * and forgotten between study sessions.
 */
(function (global) {
  "use strict";

  var NAV = [
    { href: "index.html", label: "Home" },
    { href: "learn.html", label: "Learn" },
    { href: "quiz.html", label: "Quiz" },
    { href: "exam.html", label: "Exam technique" },
    { href: "selfcheck.html", label: "Self-check" },
    { href: "mock.html", label: "Mock exam" },
    { href: "sources.html", label: "Sources" }
  ];

  function currentPage() {
    var path = global.location.pathname;
    var file = path.substring(path.lastIndexOf("/") + 1);
    return file === "" ? "index.html" : file;
  }

  function bannerHTML() {
    return (
      '<div class="cc-staleness-banner" role="note" data-cc-banner="staleness">' +
      '<p class="max-w-5xl mx-auto">' +
      "<strong>Outline changed on 1 September 2026.</strong> " +
      "Some of your own study material predates it and is now partly wrong \u2014 " +
      '<a href="sources.html">see which sources are stale</a>.' +
      "</p>" +
      "</div>"
    );
  }

  function icon(n) {
    return (global.CC_ICONS && global.CC_ICONS[n]) || "";
  }

  function byId(id) {
    return document.getElementById(id);
  }

  /* The sidebar shows at this width and up; below it the top bar and the menu dialog take over. */
  var DESKTOP = "(min-width: 1024px)";

  function navListHTML(page) {
    return (
      '<ul class="cc-nav-list">' +
      NAV.map(function (item) {
        var current = item.href === page;
        return (
          '<li><a href="' + item.href + '"' + (current ? ' aria-current="page"' : "") + ">" +
          (current ? '<span class="cc-nav-arrow" aria-hidden="true">\u2192</span>' : "") +
          item.label +
          "</a></li>"
        );
      }).join("") +
      "</ul>"
    );
  }

  /**
   * Below 1024px: a sticky top bar with the brand and a Menu button that opens a native <dialog>.
   * At 1024px and up: a fixed 14rem sidebar. One #cc-prefs block (theme, effects, sound) moves
   * between the sidebar and the dialog, so its ids stay unique.
   */
  function headerHTML(page) {
    var links = navListHTML(page);

    return (
      '<header class="cc-topbar">' +
      '<div class="cc-topbar-inner">' +
      '<a href="index.html" class="cc-brand">CC Revision</a>' +
      '<button type="button" class="cc-btn cc-btn--ghost text-sm cc-icon-btn" id="cc-menu-button"' +
      ' aria-haspopup="dialog" aria-controls="cc-menu">' +
      icon("menu") + "Menu</button>" +
      "</div>" +
      "</header>" +
      '<nav class="cc-sidebar cc-nav" aria-label="Main">' +
      '<a href="index.html" class="cc-brand">CC Revision</a>' +
      links +
      '<div id="cc-prefs-slot-side" class="cc-prefs-slot"></div>' +
      "</nav>" +
      '<dialog id="cc-menu" class="cc-menu" aria-label="Menu">' +
      '<div class="cc-menu-inner">' +
      '<div class="cc-menu-head">' +
      '<a href="index.html" class="cc-brand">CC Revision</a>' +
      '<button type="button" class="cc-btn cc-btn--ghost text-sm cc-icon-btn" id="cc-menu-close" autofocus>' +
      icon("close") + "Close</button>" +
      "</div>" +
      '<nav class="cc-nav" aria-label="Main menu">' + links + "</nav>" +
      '<div id="cc-prefs-slot-menu" class="cc-prefs-slot"></div>' +
      "</div>" +
      "</dialog>" +
      '<div id="cc-prefs" class="cc-prefs">' +
      '<div id="cc-theme-mount"></div>' +
      '<div id="cc-effects-mount"></div>' +
      '<div id="cc-sound-mount"></div>' +
      "</div>"
    );
  }

  function isDesktop() {
    return !!(global.matchMedia && global.matchMedia(DESKTOP).matches);
  }

  /** Move the single prefs block into whichever navigation is visible at this width. */
  function placePrefs() {
    var prefs = byId("cc-prefs");
    var slot = byId(isDesktop() ? "cc-prefs-slot-side" : "cc-prefs-slot-menu");
    if (prefs && slot && prefs.parentNode !== slot) slot.appendChild(prefs);
  }

  var viewportWatched = false;

  function watchViewport() {
    if (viewportWatched || !global.matchMedia) return;
    var query = global.matchMedia(DESKTOP);
    var onChange = function () {
      var menu = byId("cc-menu");
      if (query.matches && menu && menu.open && typeof menu.close === "function") menu.close();
      placePrefs();
    };
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", onChange);
    } else if (typeof query.addListener === "function") {
      query.addListener(onChange);
    }
    viewportWatched = true;
  }

  /* Native <dialog>: Escape closes it, focus is trapped while open, and on close focus returns to
   * the Menu button. Following a link closes it too. */
  function bindMenu() {
    var menu = byId("cc-menu");
    var openButton = byId("cc-menu-button");
    var closeButton = byId("cc-menu-close");
    if (!menu || !openButton) return;

    function closeMenu() {
      if (typeof menu.close === "function") {
        menu.close();
      } else {
        menu.removeAttribute("open");
        openButton.focus();
      }
    }

    openButton.addEventListener("click", function () {
      placePrefs();
      if (typeof menu.showModal === "function") {
        menu.showModal();
      } else {
        menu.setAttribute("open", "");
        if (closeButton) closeButton.focus();
      }
    });
    if (closeButton) closeButton.addEventListener("click", closeMenu);
    menu.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("a")) closeMenu();
    });
    /* quiz.js and mock.js listen for 1-5 and Enter on document. Keys pressed inside the open
     * menu, or Enter on the Menu button, must not reach them and answer the question behind it.
     * stopPropagation keeps each key's default action (Escape still closes, Enter still clicks). */
    menu.addEventListener("keydown", function (event) {
      event.stopPropagation();
    });
    openButton.addEventListener("keydown", function (event) {
      if (event.key === "Enter") event.stopPropagation();
    });
    /* The prefs block (theme, effects, sound) sits in the always-visible sidebar at 1024px and
     * up, outside the menu guard above. Keys on its controls must not reach the quiz either. */
    var prefs = byId("cc-prefs");
    if (prefs) {
      prefs.addEventListener("keydown", function (event) {
        event.stopPropagation();
      });
    }
    menu.addEventListener("close", function () {
      // At 1024px and wider the Menu button is display:none; focusing it would drop focus to body.
      if (openButton.getClientRects && openButton.getClientRects().length === 0) return;
      openButton.focus();
    });
  }

  /* --- Theme -----------------------------------------------------------------
   * Light, dark or system, stored as the optional cc.v1.prefs.theme by assets/js/theme.js. */

  function renderThemeToggle() {
    var mount = byId("cc-theme-mount");
    if (!mount || !global.CC_THEME) return;
    var current = global.CC_THEME.get();
    var choices = [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" }
    ];

    mount.innerHTML =
      '<fieldset class="cc-theme-toggle">' +
      '<legend>Theme</legend>' +
      choices.map(function (choice) {
        return (
          '<label><input type="radio" name="cc-theme" value="' + choice.value + '"' +
          (choice.value === current ? " checked" : "") + "> " + choice.label + "</label>"
        );
      }).join("") +
      "</fieldset>";

    var inputs = mount.querySelectorAll('input[name="cc-theme"]');
    Array.prototype.forEach.call(inputs, function (input) {
      input.addEventListener("change", function () {
        if (input.checked) global.CC_THEME.set(input.value);
      });
    });
  }

  /* --- Reduced effects ---------------------------------------------------
   * cc.v1.prefs.reducedEffects is the in-site way to switch off decorative motion and texture
   * without changing OS settings. It is additive to the prefers-reduced-motion and
   * prefers-reduced-transparency media queries in app.css, never a way to switch those off: the
   * body class only ever removes effects.
   */

  function effectsReduced() {
    return !!(global.CC_STORE && global.CC_STORE.get("prefs").reducedEffects);
  }

  /** Put (or remove) the body class the CSS gates decorative effects on. */
  function applyEffectsPreference() {
    var reduced = effectsReduced();
    // theme.js already set the <html> class before first paint; keep it in step with the toggle.
    var root = document.documentElement;
    if (root && root.classList) root.classList.toggle("cc-reduced-effects", reduced);
    if (!document.body) return;
    if (reduced) {
      document.body.classList.add("cc-reduced-effects");
    } else {
      document.body.classList.remove("cc-reduced-effects");
    }
  }

  function renderEffectsToggle() {
    var mount = document.getElementById("cc-effects-mount");
    if (!mount) return;
    var reduced = effectsReduced();

    mount.innerHTML =
      '<button type="button" class="cc-btn cc-btn--ghost text-sm cc-icon-btn" id="cc-effects-toggle"' +
      ' aria-pressed="' + String(reduced) + '">' +
      icon(reduced ? "circle" : "sparkle") +
      "Effects " + (reduced ? "off" : "on") +
      "</button>";

    var button = document.getElementById("cc-effects-toggle");
    if (button) {
      button.addEventListener("click", function () {
        if (global.CC_STORE) {
          global.CC_STORE.update("prefs", function (current) {
            current.reducedEffects = !effectsReduced();
            return current;
          });
        }
        applyEffectsPreference();
        renderEffectsToggle();
        var again = document.getElementById("cc-effects-toggle");
        if (again) again.focus();
      });
    }
  }

  /* --- Footer and privacy note (docs/design/REDESIGN-ADDENDUM.md section 6) --- */

  function footerHTML() {
    return (
      '<div class="max-w-5xl mx-auto px-4 py-6">' +
      '<details class="cc-privacy">' +
      "<summary>Privacy</summary>" +
      '<ul class="mt-2 space-y-1 text-sm">' +
      "<li>Your progress, streak, XP, mistakes and preferences are stored only in this browser's local storage.</li>" +
      "<li>Nothing is sent to any server.</li>" +
      "<li>There are no cookies, analytics or trackers.</li>" +
      "<li>Tailwind CSS loads from cdn.tailwindcss.com, and the fonts are self-hosted on this site.</li>" +
      "</ul>" +
      "</details>" +
      "</div>"
    );
  }

  /** Append the footer after <main>, or refresh it on a second call. */
  function renderFooter() {
    if (!document.body) return;
    var footer = byId("cc-footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.id = "cc-footer";
      footer.className = "cc-footer";
      document.body.appendChild(footer);
    }
    footer.innerHTML = footerHTML();
  }

  /**
   * Inject the staleness banner, the top bar, the sidebar and the menu dialog into #cc-chrome
   * (or the top of <body>), and the footer after <main>.
   * Safe to call once per page load; a second call replaces the existing chrome.
   */
  function renderChrome() {
    var mount = document.getElementById("cc-chrome");
    if (!mount) {
      mount = document.createElement("div");
      mount.id = "cc-chrome";
      document.body.insertBefore(mount, document.body.firstChild);
    }
    mount.innerHTML = bannerHTML() + headerHTML(currentPage());
    placePrefs();
    watchViewport();
    bindMenu();
    applyEffectsPreference();
    renderThemeToggle();
    renderEffectsToggle();
    renderFooter();
    return mount;
  }

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Render the five-domain path into #cc-domains: weight, authored item count and a link that
   * starts that domain's quiz. Needs data/outline.js and assets/js/bank.js on the page.
   */
  function renderDomainList() {
    var mount = document.getElementById("cc-domains");
    if (!mount || !global.CC_OUTLINE || !global.CC_BANK) return;

    var progress = global.CC_PROGRESS && typeof global.CC_PROGRESS.domainCompletion === "function"
      ? global.CC_PROGRESS
      : null;

    /* A path: one node per domain, the domain number as its marker (ink-filled once every
     * question has been answered correctly), a completion bar, and the ways into the domain. */
    mount.innerHTML = global.CC_OUTLINE.map(function (domain) {
      var items = global.CC_BANK.byDomain(domain.number).length;
      var newTag = domain.newIn2026
        ? ' <span class="cc-tag cc-tag--new">New in the Sept 2026 outline</span>'
        : "";
      var start = items > 0
        ? '<a class="cc-btn" href="quiz.html?domain=' + domain.number + '">Start domain ' + domain.number + ' quiz</a>'
        : '<span class="cc-meta">No questions yet</span>';
      var quick = items > 0
        ? '<a class="cc-btn cc-btn--ghost" href="quiz.html?domain=' + domain.number + '&amp;limit=10">Quick 10' +
          '<span class="cc-sr-only"> from domain ' + domain.number + "</span></a>"
        : "";
      var done = progress ? progress.domainCompletion(domain.number) : null;
      var pct = done && done.total ? Math.round((done.done / done.total) * 100) : 0;
      var bar = done
        ? '<div class="cc-path-progress">' +
          '<div class="cc-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
          '<span class="cc-meta">' + pct + "% done</span>" +
          "</div>"
        : "";

      return (
        '<li class="cc-path-node' + (done && done.total > 0 && done.done >= done.total ? " cc-path-node--done" : "") + '">' +
        '<span class="cc-path-marker" aria-hidden="true">' + domain.number + "</span>" +
        '<div class="cc-card p-4">' +
        '<h3 class="text-lg font-semibold">Domain ' +
        domain.number +
        " \u2014 " +
        escapeHTML(domain.title) +
        newTag +
        "</h3>" +
        '<p class="text-sm mb-3" style="color:var(--cc-text-muted)">' +
        domain.weight +
        "% of the exam \u00b7 " +
        items +
        (items === 1 ? " question" : " questions") +
        " authored \u00b7 " +
        domain.objectives.length +
        " objectives</p>" +
        bar +
        '<div class="flex flex-wrap gap-2 items-center">' +
        start +
        '<a class="cc-btn cc-btn--ghost" href="learn.html?domain=' +
        domain.number +
        '">Learn this domain</a>' +
        quick +
        "</div>" +
        "</div>" +
        "</li>"
      );
    }).join("");
  }

  /**
   * Render data/sources.js into #cc-sources, one row per source with its freshness badge.
   * Needs data/sources.js on the page.
   */
  function renderSources() {
    var mount = document.getElementById("cc-sources");
    if (!mount || !global.CC_SOURCES) return;

    mount.innerHTML = global.CC_SOURCES.map(function (source) {
      return (
        '<li class="cc-card p-4">' +
        '<div class="flex flex-wrap items-baseline gap-2">' +
        '<h3 class="text-lg font-semibold">' +
        escapeHTML(source.title) +
        "</h3>" +
        '<span class="cc-tag cc-tag--' +
        escapeHTML(source.freshness) +
        '">' +
        escapeHTML(source.freshness) +
        "</span>" +
        '<span class="cc-tag">' +
        escapeHTML(source.use) +
        "</span>" +
        "</div>" +
        '<p class="text-sm mt-1" style="color:var(--cc-text-muted)">' +
        escapeHTML(source.kind) +
        " \u00b7 " +
        '<a class="underline" style="color:var(--cc-accent)" href="' +
        escapeHTML(source.url) +
        '" rel="noopener noreferrer" target="_blank">' +
        escapeHTML(source.url) +
        "</a></p>" +
        '<p class="mt-2">' +
        escapeHTML(source.note) +
        "</p>" +
        "</li>"
      );
    }).join("");
  }

  /**
   * Render every objective whose research could not be confirmed into #cc-uncertain, straight from
   * the confidence flags in data/outline.js. Needs data/outline.js on the page.
   */
  function renderUncertainSubtopics() {
    var mount = document.getElementById("cc-uncertain");
    if (!mount || !global.CC_OUTLINE) return;

    var rows = [];
    global.CC_OUTLINE.forEach(function (domain) {
      domain.objectives.forEach(function (objective) {
        if (objective.confidence !== "uncertain") return;
        rows.push(
          '<li class="cc-card p-4">' +
          '<div class="flex flex-wrap items-baseline gap-2">' +
          '<h3 class="font-semibold">Domain ' + domain.number + ", objective " +
          escapeHTML(objective.id) + " \u2014 " + escapeHTML(objective.title) + "</h3>" +
          '<span class="cc-tag cc-tag--unverified">unverified</span>' +
          (isNewIn2026(objective) || domain.newIn2026
            ? '<span class="cc-tag cc-tag--new">New in the Sept 2026 outline</span>'
            : "") +
          "</div>" +
          '<p class="mt-1 text-sm">' + escapeHTML(objective.uncertaintyNote) + "</p>" +
          "</li>"
        );
      });
    });

    mount.innerHTML = rows.length
      ? rows.join("")
      : '<li class="cc-card p-4"><p>Every objective in data/outline.js is marked confirmed.</p></li>';
  }

  function isNewIn2026(entity) {
    return entity.newIn2026 === true || (entity.tags || []).indexOf("new-in-2026") !== -1;
  }

  global.renderChrome = renderChrome;
  global.renderEffectsToggle = renderEffectsToggle;
  global.renderThemeToggle = renderThemeToggle;
  global.applyEffectsPreference = applyEffectsPreference;
  global.renderDomainList = renderDomainList;
  global.renderSources = renderSources;
  global.renderUncertainSubtopics = renderUncertainSubtopics;
})(window);
