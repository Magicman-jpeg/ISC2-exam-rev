/*
 * assets/js/learn.js — the learn flow: concept explainer -> worked example -> practice -> checkpoint.
 *
 * EXPLAINER DATA SHAPE (data/explainers/dN.js, one register call per file):
 *
 *   CC_EXPLAINERS.register("d1", {
 *     "1.1": {
 *       concept: [ "paragraph", "paragraph" ],            // plain prose, no HTML, first-timer level
 *       terms: [ { term: "Non-repudiation", definition: "..." } ],  // every term the objective names
 *       workedExample: { scenario: "...", reasoning: "..." },       // one concrete case, then the thinking
 *       sources: [ { claim: "<=30 words", url: "https://...", label: "ISC2 exam outline",
 *                    freshness: "current" | "pre-2026-outline" | "unverified" } ]
 *     }
 *   });
 *
 * Keys are objective ids from data/outline.js. Every field is optional: an entry with empty
 * concept/terms/workedExample renders as "still being written" so the page works before the
 * content features fill it in. The renderer never trusts the data to be present.
 *
 * Page contract (learn.html): #cc-learn render target, optional #cc-learn-title.
 * URL: learn.html?domain=N renders one section per objective of that domain; with no parameter it
 * renders the chooser.
 */
var CC_EXPLAINERS = (function (global) {
  "use strict";

  var byDomain = {}; /* "d1" -> { "1.1": entry } */

  /** Register one domain's explainer entries, keyed by objective id. Re-registering replaces. */
  function register(domainKey, entries) {
    byDomain[domainKey] = entries && typeof entries === "object" ? entries : {};
    return Object.keys(byDomain[domainKey]).length;
  }

  /** The entry for one objective id, or null when nothing is registered for it. */
  function forObjective(objectiveId) {
    var domainKey = "d" + String(objectiveId).split(".")[0];
    var entries = byDomain[domainKey] || {};
    return entries[objectiveId] || null;
  }

  /** Every entry registered for a domain, by number (1-5) or key ("d1"). */
  function forDomain(n) {
    var key = typeof n === "number" ? "d" + n : String(n);
    return byDomain[key] || {};
  }

  return { register: register, forObjective: forObjective, forDomain: forDomain };
})(typeof window !== "undefined" ? window : globalThis);

(function (global) {
  "use strict";

  var el = {};

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function domainByNumber(number) {
    return (global.CC_OUTLINE || []).filter(function (domain) {
      return domain.number === number;
    })[0];
  }

  function itemCount(objectiveId) {
    if (!global.CC_BANK) return null;
    return global.CC_BANK.byObjective(objectiveId).length;
  }

  function isNewIn2026(entity) {
    return entity.newIn2026 === true || (entity.tags || []).indexOf("new-in-2026") !== -1;
  }

  function newTagHTML(entity) {
    return isNewIn2026(entity)
      ? ' <span class="cc-tag cc-tag--new">New in the Sept 2026 outline</span>'
      : "";
  }

  function uncertainHTML(objective) {
    if (objective.confidence !== "uncertain") return "";
    return (
      '<p class="cc-explanation cc-explanation--incorrect mt-2 text-sm" data-uncertain>' +
      "<strong>Unconfirmed subtopic.</strong> " +
      escapeHTML(
        objective.uncertaintyNote ||
          "Our research could not confirm this part of the outline, so treat the scope as approximate."
      ) +
      "</p>"
    );
  }

  function listHTML(values, className) {
    if (!values || values.length === 0) return "";
    return (
      '<ul class="' +
      className +
      '">' +
      values
        .map(function (value) {
          return "<li>" + escapeHTML(value) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function conceptHTML(entry) {
    var paragraphs = (entry && entry.concept) || [];
    if (paragraphs.length === 0) {
      return (
        '<p class="mt-2" style="color:var(--cc-text-muted)">The explainer for this objective is still ' +
        "being written. The subtopics above are the scope to revise, and the practice questions below " +
        "already explain every option.</p>"
      );
    }
    return paragraphs
      .map(function (text) {
        return '<p class="mt-2 cc-prose">' + escapeHTML(text) + "</p>";
      })
      .join("");
  }

  function termsHTML(entry) {
    var terms = (entry && entry.terms) || [];
    if (terms.length === 0) return "";
    return (
      '<h4 class="font-semibold mt-4">Terms this objective uses</h4>' +
      '<dl class="mt-1 space-y-1 text-sm">' +
      terms
        .map(function (pair) {
          return (
            '<dt class="font-semibold">' +
            escapeHTML(pair.term) +
            "</dt><dd>" +
            escapeHTML(pair.definition) +
            "</dd>"
          );
        })
        .join("") +
      "</dl>"
    );
  }

  function workedExampleHTML(entry) {
    var example = entry && entry.workedExample;
    if (!example || (!example.scenario && !example.reasoning)) return "";
    return (
      '<h4 class="font-semibold mt-4">Worked example</h4>' +
      (example.scenario ? '<p class="mt-1 cc-prose">' + escapeHTML(example.scenario) + "</p>" : "") +
      (example.reasoning
        ? '<p class="cc-explanation cc-explanation--correct mt-2"><strong>How to think about it:</strong> ' +
          escapeHTML(example.reasoning) +
          "</p>"
        : "")
    );
  }

  function sourcesHTML(entry) {
    var sources = (entry && entry.sources) || [];
    if (sources.length === 0) return "";
    return (
      '<div class="mt-3 text-sm"><p class="font-semibold">Where this comes from</p>' +
      '<ul class="list-disc pl-5">' +
      sources
        .map(function (note) {
          return (
            "<li>" +
            escapeHTML(note.claim) +
            ' <a class="underline" style="color:var(--cc-accent)" href="' +
            escapeHTML(note.url) +
            '" rel="noopener noreferrer" target="_blank">' +
            escapeHTML(note.label) +
            "</a> " +
            '<span class="cc-tag cc-tag--' +
            escapeHTML(note.freshness) +
            '">' +
            escapeHTML(note.freshness) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul></div>"
    );
  }

  function practiceHTML(objective) {
    var count = itemCount(objective.id);
    if (count === null) {
      return (
        '<a class="cc-btn" href="quiz.html?objective=' +
        encodeURIComponent(objective.id) +
        '">Practise objective ' +
        escapeHTML(objective.id) +
        "</a>"
      );
    }
    if (count === 0) {
      return '<span class="cc-meta">No practice questions yet</span>';
    }
    return (
      '<a class="cc-btn" href="quiz.html?objective=' +
      encodeURIComponent(objective.id) +
      '">Practise objective ' +
      escapeHTML(objective.id) +
      " (" +
      count +
      (count === 1 ? " question" : " questions") +
      ")</a>"
    );
  }

  function objectiveHTML(objective) {
    var entry = CC_EXPLAINERS.forObjective(objective.id);
    return (
      '<section class="cc-card p-5" data-objective="' +
      escapeHTML(objective.id) +
      '" aria-labelledby="obj-' +
      escapeHTML(objective.id) +
      '">' +
      '<h3 class="text-lg font-semibold" id="obj-' +
      escapeHTML(objective.id) +
      '">' +
      escapeHTML(objective.id) +
      " \u2014 " +
      escapeHTML(objective.title) +
      newTagHTML(objective) +
      "</h3>" +
      uncertainHTML(objective) +
      '<h4 class="font-semibold mt-3">What this objective covers</h4>' +
      listHTML(objective.subtopics, "list-disc pl-5 mt-1 text-sm") +
      '<h4 class="font-semibold mt-4">Concept</h4>' +
      conceptHTML(entry) +
      termsHTML(entry) +
      workedExampleHTML(entry) +
      sourcesHTML(entry) +
      '<div class="mt-4 flex flex-wrap gap-2 items-center">' +
      practiceHTML(objective) +
      "</div>" +
      "</section>"
    );
  }

  function checkpointHTML(domain) {
    var count = global.CC_BANK ? global.CC_BANK.byDomain(domain.number).length : null;
    return (
      '<section class="cc-card p-5" aria-labelledby="checkpoint-heading">' +
      '<h3 class="text-lg font-semibold" id="checkpoint-heading">Domain ' +
      domain.number +
      " checkpoint</h3>" +
      '<p class="mt-1">Worked through every objective above? Take the checkpoint: a mixed set across the ' +
      "whole domain, marked the same way as practice, with every option explained.</p>" +
      '<div class="mt-3 flex flex-wrap gap-2 items-center">' +
      (count === 0
        ? '<span class="cc-meta">No questions in this domain yet</span>'
        : '<a class="cc-btn" href="quiz.html?domain=' +
          domain.number +
          '&amp;mode=checkpoint">Start the domain ' +
          domain.number +
          " checkpoint</a>") +
      '<a class="cc-btn cc-btn--ghost" href="mock.html">Or sit the full timed mock</a>' +
      "</div>" +
      "</section>"
    );
  }

  function renderChooser() {
    if (el.title) el.title.textContent = "Pick a domain to learn";
    el.root.innerHTML =
      '<ul class="list-none p-0 space-y-3">' +
      (global.CC_OUTLINE || [])
        .map(function (domain) {
          return (
            '<li class="cc-card p-4">' +
            '<h3 class="text-lg font-semibold">Domain ' +
            domain.number +
            " \u2014 " +
            escapeHTML(domain.title) +
            newTagHTML(domain) +
            "</h3>" +
            '<p class="text-sm mb-3" style="color:var(--cc-text-muted)">' +
            domain.weight +
            "% of the exam \u00b7 " +
            domain.objectives.length +
            " objectives</p>" +
            '<a class="cc-btn" href="learn.html?domain=' +
            domain.number +
            '">Learn domain ' +
            domain.number +
            "</a>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>";
  }

  function renderDomain(domain) {
    var heading = "Domain " + domain.number + " \u2014 " + domain.title;
    if (el.title) el.title.textContent = heading;
    document.title = heading + " \u00b7 Learn \u00b7 CC Revision";

    el.root.innerHTML =
      '<div class="cc-card p-4 mb-3">' +
      '<h2 class="text-xl font-bold">' +
      escapeHTML(heading) +
      newTagHTML(domain) +
      "</h2>" +
      '<p class="text-sm mt-1" style="color:var(--cc-text-muted)">' +
      domain.weight +
      "% of the exam \u00b7 " +
      domain.objectives.length +
      " objectives \u00b7 read the concept, follow the worked example, practise the objective, then take the checkpoint.</p>" +
      "</div>" +
      '<div class="space-y-3">' +
      domain.objectives.map(objectiveHTML).join("") +
      checkpointHTML(domain) +
      "</div>";
  }

  function start() {
    el.root = document.getElementById("cc-learn");
    el.title = document.getElementById("cc-learn-title");
    if (!el.root) return;

    var number = parseInt(new URLSearchParams(global.location.search).get("domain"), 10);
    var domain = number > 0 ? domainByNumber(number) : null;

    if (domain) {
      renderDomain(domain);
    } else {
      renderChooser();
    }
  }

  global.CC_LEARN = { start: start };
})(window);
