/*
 * assets/js/chrome.js — the shared page chrome: staleness banner + header nav.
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

  function headerHTML(page) {
    var links = NAV.map(function (item) {
      var current = item.href === page ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + current + ">" + item.label + "</a>";
    }).join("");

    return (
      '<header class="cc-header">' +
      '<div class="max-w-5xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">' +
      '<a href="index.html" class="font-bold tracking-tight text-lg">CC Revision</a>' +
      '<nav class="cc-nav flex flex-wrap items-center gap-1 text-sm" aria-label="Main">' +
      links +
      "</nav>" +
      '<div class="ml-auto flex items-center gap-2">' +
      '<div id="cc-effects-mount"></div>' +
      '<div id="cc-sound-mount"></div>' +
      "</div>" +
      "</div>" +
      "</header>"
    );
  }

  /* --- Reduced effects ---------------------------------------------------
   * cc.v1.prefs.reducedEffects is the in-site way to damp the decorative glow without changing OS
   * settings. It is additive to the prefers-reduced-motion and prefers-reduced-transparency media
   * queries in app.css, never a way to switch those off: the body class only ever removes effects.
   */

  function effectsReduced() {
    return !!(global.CC_STORE && global.CC_STORE.get("prefs").reducedEffects);
  }

  /** Put (or remove) the body class the CSS gates decorative effects on. */
  function applyEffectsPreference() {
    if (!document.body) return;
    if (effectsReduced()) {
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
      '<button type="button" class="cc-btn cc-btn--ghost text-sm" id="cc-effects-toggle"' +
      ' aria-pressed="' + String(reduced) + '">' +
      '<span aria-hidden="true">' + (reduced ? "\u25cb" : "\u2728") + "</span> " +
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

  /**
   * Inject the staleness banner and the header into #cc-chrome (or the top of <body>).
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
    applyEffectsPreference();
    renderEffectsToggle();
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

    mount.innerHTML = global.CC_OUTLINE.map(function (domain) {
      var items = global.CC_BANK.byDomain(domain.number).length;
      var newTag = domain.newIn2026
        ? ' <span class="cc-tag cc-tag--new">New in the Sept 2026 outline</span>'
        : "";
      var start = items > 0
        ? '<a class="cc-btn" href="quiz.html?domain=' + domain.number + '">Start domain ' + domain.number + ' quiz</a>'
        : '<span class="cc-tag">No questions yet</span>';

      return (
        '<li class="cc-card p-4">' +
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
        '<div class="flex flex-wrap gap-2 items-center">' +
        start +
        '<a class="cc-btn cc-btn--ghost" href="learn.html?domain=' +
        domain.number +
        '">Learn this domain</a>' +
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
  global.applyEffectsPreference = applyEffectsPreference;
  global.renderDomainList = renderDomainList;
  global.renderSources = renderSources;
  global.renderUncertainSubtopics = renderUncertainSubtopics;
})(window);
