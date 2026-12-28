/*
 * assets/js/selfcheck.js — the "one sentence per bullet" self-check.
 *
 * The last-hours activity recommended to us is to stop collecting material and walk the official
 * objective list line by line, saying out loud whether you can explain each bullet in one sentence
 * (docs/EXAM-DAY-ADDENDUM.md, R3 — reported candidate guidance, not official ISC2 instruction).
 *
 * This page renders every subtopic bullet from data/outline.js as a three-state self-rating:
 * "I can explain it", "Shaky", or no rating at all. Ratings live in cc.v1.selfcheck via
 * assets/js/storage.js, keyed "<objectiveId>::<bullet index>", so a reload keeps them.
 *
 * URL:
 *   selfcheck.html                 every domain, heaviest-weighted first
 *   selfcheck.html?domain=4        one domain
 *   selfcheck.html?filter=weak     only bullets rated shaky or not yet rated
 *
 * Page contract: #cc-selfcheck render target, optional #cc-selfcheck-summary and #cc-live.
 */
(function (global) {
  "use strict";

  /* The three heaviest domains, in weight order: 24%, 21.3%, 20%. The final review block in
   * assets/js/schedule.js points here and at these three first. */
  var HEAVIEST = [1, 4, 3];

  var el = {};

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function params() {
    return new URLSearchParams(global.location.search);
  }

  function store() {
    return global.CC_STORE;
  }

  function ratings() {
    return store() ? store().get("selfcheck") : {};
  }

  function keyFor(objectiveId, index) {
    return objectiveId + "::" + index;
  }

  /** Write one bullet's rating. Passing "" clears it back to unrated. */
  function rate(objectiveId, index, value) {
    if (!store()) return;
    store().update("selfcheck", function (current) {
      if (value) {
        current[keyFor(objectiveId, index)] = value;
      } else {
        delete current[keyFor(objectiveId, index)];
      }
      return current;
    });
  }

  /** Domains in render order: the requested one, or all five heaviest-weighted first. */
  function domainsToRender() {
    var all = global.CC_OUTLINE || [];
    var requested = parseInt(params().get("domain"), 10);
    if (requested > 0) {
      return all.filter(function (domain) {
        return domain.number === requested;
      });
    }
    return all.slice().sort(function (a, b) {
      return b.weight - a.weight;
    });
  }

  /** Every bullet across the whole outline, with its current rating. */
  function bullets() {
    var current = ratings();
    var out = [];
    (global.CC_OUTLINE || []).forEach(function (domain) {
      domain.objectives.forEach(function (objective) {
        (objective.subtopics || []).forEach(function (text, index) {
          out.push({
            domain: domain.number,
            objectiveId: objective.id,
            text: text,
            index: index,
            rating: current[keyFor(objective.id, index)] || ""
          });
        });
      });
    });
    return out;
  }

  /** Counts over the whole outline, not just the rendered slice. */
  function tally() {
    return bullets().reduce(
      function (acc, bullet) {
        acc.total += 1;
        if (bullet.rating === "yes") acc.yes += 1;
        else if (bullet.rating === "shaky") acc.shaky += 1;
        else acc.unrated += 1;
        return acc;
      },
      { total: 0, yes: 0, shaky: 0, unrated: 0 }
    );
  }

  function weakOnly() {
    return params().get("filter") === "weak";
  }

  /* --- Rendering ---------------------------------------------------------- */

  function bulletHTML(objective, text, index, rating) {
    var name = "sc-" + objective.id.replace(/\./g, "-") + "-" + index;
    function radio(value, label) {
      var checked = rating === value ? " checked" : "";
      return (
        '<label class="inline-flex items-center gap-1 mr-4">' +
        '<input type="radio" name="' + name + '" value="' + value + '"' + checked +
        ' data-objective="' + escapeHTML(objective.id) + '" data-index="' + index + '">' +
        "<span>" + label + "</span>" +
        "</label>"
      );
    }

    return (
      '<li class="cc-card p-3">' +
      '<fieldset class="border-0 p-0 m-0">' +
      '<legend class="font-semibold">' + escapeHTML(text) + "</legend>" +
      '<p class="text-sm mb-2" style="color:var(--cc-text-muted)">Objective ' +
      escapeHTML(objective.id) + ". Say it out loud in one sentence, then rate yourself.</p>" +
      '<div class="text-sm flex flex-wrap">' +
      radio("yes", "I can explain it") +
      radio("shaky", "Shaky") +
      radio("", "Not rated") +
      "</div>" +
      "</fieldset>" +
      "</li>"
    );
  }

  function objectiveHTML(objective, current) {
    var rows = (objective.subtopics || [])
      .map(function (text, index) {
        var rating = current[keyFor(objective.id, index)] || "";
        if (weakOnly() && rating === "yes") return "";
        return bulletHTML(objective, text, index, rating);
      })
      .join("");

    if (rows === "") return "";

    return (
      '<section class="mb-4" aria-labelledby="sc-obj-' + escapeHTML(objective.id) + '">' +
      '<h3 class="font-semibold mb-2" id="sc-obj-' + escapeHTML(objective.id) + '">' +
      escapeHTML(objective.id) + " \u2014 " + escapeHTML(objective.title) +
      (objective.confidence === "uncertain"
        ? ' <span class="cc-tag cc-tag--unverified">unverified numbering</span>'
        : "") +
      "</h3>" +
      '<ul class="list-none p-0 space-y-2">' + rows + "</ul>" +
      '<p class="mt-2 text-sm"><a class="underline" style="color:var(--cc-accent)" href="learn.html?domain=' +
      escapeHTML(String(objective.id).split(".")[0]) + '#obj-' + escapeHTML(objective.id) +
      '">Read the explainer for ' + escapeHTML(objective.id) + "</a> \u00b7 " +
      '<a class="underline" style="color:var(--cc-accent)" href="quiz.html?objective=' +
      encodeURIComponent(objective.id) + '">practise it</a></p>' +
      "</section>"
    );
  }

  function domainHTML(domain, current) {
    var body = domain.objectives
      .map(function (objective) {
        return objectiveHTML(objective, current);
      })
      .join("");

    if (body === "") {
      body = '<p style="color:var(--cc-text-muted)">Every bullet in this domain is rated "I can explain it".</p>';
    }

    return (
      '<section class="cc-card p-4 mb-4" aria-labelledby="sc-domain-' + domain.number + '">' +
      '<h2 class="text-xl font-bold" id="sc-domain-' + domain.number + '">Domain ' + domain.number +
      " \u2014 " + escapeHTML(domain.title) +
      (HEAVIEST.indexOf(domain.number) !== -1
        ? ' <span class="cc-tag">heaviest weight</span>'
        : "") +
      "</h2>" +
      '<p class="text-sm mb-3" style="color:var(--cc-text-muted)">' + domain.weight +
      "% of the exam</p>" +
      body +
      "</section>"
    );
  }

  function renderSummary() {
    var mount = document.getElementById("cc-selfcheck-summary");
    if (!mount) return;
    var counts = tally();

    mount.className = "cc-card p-4 mb-4";
    mount.innerHTML =
      '<h2 class="text-lg font-semibold">Where you stand</h2>' +
      '<p class="mt-1">Of <strong>' + counts.total + "</strong> objective bullets you can explain <strong>" +
      counts.yes + "</strong>, rated <strong>" + counts.shaky + "</strong> shaky and have not yet rated <strong>" +
      counts.unrated + "</strong>.</p>" +
      '<div class="mt-2 h-2 rounded" style="background:var(--cc-surface-raised)">' +
      '<div class="h-2 rounded" style="width:' +
      (counts.total ? Math.round((counts.yes / counts.total) * 100) : 0) +
      '%;background:var(--cc-accent)"></div>' +
      "</div>" +
      '<div class="mt-3 flex flex-wrap gap-2">' +
      (weakOnly()
        ? '<a class="cc-btn cc-btn--ghost" href="selfcheck.html">Show every bullet</a>'
        : '<a class="cc-btn" href="selfcheck.html?filter=weak">Show only shaky and unrated (' +
          (counts.shaky + counts.unrated) + ")</a>") +
      HEAVIEST.map(function (n) {
        return '<a class="cc-btn cc-btn--ghost" href="selfcheck.html?domain=' + n +
          '">Domain ' + n + " only</a>";
      }).join("") +
      "</div>";
  }

  function announce(message) {
    var live = document.getElementById("cc-live");
    if (live) live.textContent = message;
  }

  function renderList() {
    var current = ratings();
    var domains = domainsToRender();

    el.root.innerHTML = domains
      .map(function (domain) {
        return domainHTML(domain, current);
      })
      .join("");

    Array.prototype.forEach.call(el.root.querySelectorAll('input[type="radio"]'), function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;
        rate(input.getAttribute("data-objective"), Number(input.getAttribute("data-index")), input.value);
        renderSummary();
        var counts = tally();
        announce(
          (input.value === "yes" ? "Marked as explainable." : input.value === "shaky" ? "Marked shaky." : "Rating cleared.") +
            " " + counts.yes + " of " + counts.total + " bullets explainable."
        );
      });
    });
  }

  function start() {
    el.root = document.getElementById("cc-selfcheck");
    if (!el.root) return;
    renderSummary();
    renderList();
  }

  global.CC_SELFCHECK = {
    HEAVIEST: HEAVIEST,
    bullets: bullets,
    tally: tally,
    rate: rate,
    start: start
  };
})(typeof window !== "undefined" ? window : globalThis);
