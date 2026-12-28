/*
 * assets/js/mock.js — the timed full-length mock exam.
 *
 * 125 items sampled at the official September 2026 domain weights (D1 24%, D2 17.3%, D3 20%,
 * D4 21.3%, D5 17.3%) through CC_BANK.sample, which falls back to the largest weighted draw the
 * current bank can supply while the bank is still being authored.
 *
 * Rules of the form: a visible countdown from 120 minutes that auto-submits at zero, NO feedback
 * of any kind until submission, free navigation forward and back, and the same keyboard contract
 * as the quiz (1-5 select, Enter moves on). Scoring maps the raw fraction linearly onto 1000
 * points with the pass line at 700, then breaks the result down per domain and lists every missed
 * item with the explanation for all of its options.
 *
 * Page contract (mock.html): #cc-mock render target, #cc-live (role=status aria-live=polite).
 * URL parameters, for verification only: ?minutes=N shortens the clock, ?items=N shortens the form.
 */
(function (global) {
  "use strict";

  var DEFAULT_ITEMS = 125;
  var DEFAULT_MINUTES = 120;
  var PASS_SCORE = 700;
  var MAX_SCORE = 1000;

  /* Official weights from the exam outline, as percentages of the form. */
  var WEIGHTS = { 1: 24, 2: 17.3, 3: 20, 4: 21.3, 5: 17.3 };

  var state = {
    items: [],
    answers: {}, /* item id -> option key */
    index: 0,
    phase: "idle", /* idle | running | done */
    endsAt: 0,
    tick: null
  };

  var el = {};

  function params() {
    return new URLSearchParams(global.location.search);
  }

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(n) {
    return (global.CC_ICONS && global.CC_ICONS[n]) || "";
  }

  function announce(message) {
    if (el.live) el.live.textContent = message;
  }

  function domainTitle(number) {
    var match = (global.CC_OUTLINE || []).filter(function (domain) {
      return domain.number === number;
    })[0];
    return match ? match.title : "Domain " + number;
  }

  function requestedItems() {
    var asked = parseInt(params().get("items"), 10);
    return asked > 0 ? asked : DEFAULT_ITEMS;
  }

  function requestedMinutes() {
    var asked = parseFloat(params().get("minutes"));
    return asked > 0 ? asked : DEFAULT_MINUTES;
  }

  function formatClock(ms) {
    var total = Math.max(0, Math.ceil(ms / 1000));
    var minutes = Math.floor(total / 60);
    var seconds = total % 60;
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
  }

  /* --- Intro -------------------------------------------------------------- */

  function renderIntro() {
    var available = CC_BANK.sample(WEIGHTS, requestedItems()).length;
    var minutes = requestedMinutes();
    var short = available < requestedItems();

    el.root.innerHTML =
      '<div class="cc-card p-5">' +
      '<h2 class="text-xl font-bold mb-2">Before you start</h2>' +
      '<ul class="list-disc pl-5 space-y-1 mb-4">' +
      "<li>This form draws <strong>" +
      available +
      "</strong> question" +
      (available === 1 ? "" : "s") +
      " at the official domain weights" +
      (short
        ? " (the bank cannot fill a full " + requestedItems() + "-item form yet, so the draw keeps the proportions and shrinks)"
        : "") +
      ".</li>" +
      "<li>You have <strong>" +
      minutes +
      " minutes</strong>. The clock is visible throughout and the paper submits itself at zero.</li>" +
      "<li>No feedback until you submit. Move with the buttons or the keyboard: <strong>1\u20135</strong> choose an option, <strong>Enter</strong> moves to the next question.</li>" +
      "<li>Every question you miss is added to your review queue.</li>" +
      "</ul>" +
      (available === 0
        ? '<p class="mb-3">There are no questions in the bank yet, so there is nothing to sit.</p><a class="cc-btn" href="index.html">Back to the domain list</a>'
        : '<button type="button" class="cc-btn" data-action="start">Start the mock exam</button>') +
      "</div>";

    var startButton = el.root.querySelector('[data-action="start"]');
    if (startButton) startButton.addEventListener("click", start);
  }

  /* --- The exam ----------------------------------------------------------- */

  function start() {
    var drawn = CC_BANK.sample(WEIGHTS, requestedItems());
    if (drawn.length === 0) return;

    state.items = drawn;
    state.answers = {};
    state.index = 0;
    state.phase = "running";
    state.endsAt = Date.now() + requestedMinutes() * 60 * 1000;

    renderExam();
    state.tick = global.setInterval(onTick, 1000);
    announce(
      "Mock exam started. " +
        state.items.length +
        " questions, " +
        requestedMinutes() +
        " minutes. No feedback is shown until you submit."
    );
  }

  function onTick() {
    var left = state.endsAt - Date.now();
    if (el.clock) {
      el.clock.textContent = formatClock(left);
      el.clock.setAttribute("datetime", "PT" + Math.max(0, Math.ceil(left / 1000)) + "S");
    }
    if (left <= 0) {
      announce("Time is up. The exam has been submitted automatically.");
      submit(true);
      return;
    }
    /* Two spoken warnings only, so the live region is not chatty during the paper. */
    var seconds = Math.ceil(left / 1000);
    if (seconds === 600 || seconds === 60) {
      announce(formatClock(left) + " remaining.");
    }
  }

  function renderExam() {
    var item = state.items[state.index];

    el.root.innerHTML =
      '<div class="cc-card p-4 mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">' +
      '<p class="cc-meta">Question ' +
      (state.index + 1) +
      " of " +
      state.items.length +
      "</p>" +
      '<p class="cc-meta">Answered ' +
      Object.keys(state.answers).length +
      " of " +
      state.items.length +
      "</p>" +
      '<p class="ml-auto cc-meta font-bold tabular-nums" style="color:var(--cc-text)" aria-label="Time remaining">\u23f1 <time id="cc-mock-clock">' +
      formatClock(state.endsAt - Date.now()) +
      "</time></p>" +
      '<div class="cc-bar basis-full" aria-hidden="true"><span style="width:' +
      Math.round((Object.keys(state.answers).length / state.items.length) * 100) +
      '%"></span></div>' +
      "</div>" +
      '<div class="cc-card p-5">' +
      '<p class="cc-meta">Domain ' +
      item.domain +
      " \u00b7 " +
      escapeHTML(domainTitle(item.domain)) +
      "</p>" +
      '<h2 class="cc-stem text-lg font-semibold mt-2 mb-4">' +
      escapeHTML(item.stem) +
      "</h2>" +
      '<ul class="space-y-2 list-none p-0">' +
      item.options
        .map(function (option, i) {
          var chosen = state.answers[item.id] === option.key;
          return (
            '<li><button type="button" class="cc-option" data-key="' +
            escapeHTML(option.key) +
            '" aria-pressed="' +
            (chosen ? "true" : "false") +
            '">' +
            '<span class="cc-option-key" aria-hidden="true">' +
            (i + 1) +
            "</span>" +
            '<span class="cc-option-text"><span class="cc-sr-only">Option ' +
            escapeHTML(option.key) +
            ": </span>" +
            escapeHTML(option.text) +
            "</span></button></li>"
          );
        })
        .join("") +
      "</ul>" +
      '<div class="mt-4 flex flex-wrap gap-2">' +
      '<button type="button" class="cc-btn cc-btn--ghost" data-action="back"' +
      (state.index === 0 ? " disabled" : "") +
      ">Back</button>" +
      '<button type="button" class="cc-btn" data-action="next"' +
      (state.index + 1 >= state.items.length ? " disabled" : "") +
      ">Next (Enter)</button>" +
      '<button type="button" class="cc-btn cc-btn--ghost ml-auto" data-action="submit">Submit exam</button>' +
      "</div>" +
      '<p class="mt-3 text-sm" style="color:var(--cc-text-muted)">Answers are not marked until you submit.</p>' +
      "</div>";

    el.clock = document.getElementById("cc-mock-clock");

    Array.prototype.forEach.call(el.root.querySelectorAll(".cc-option"), function (button) {
      button.addEventListener("click", function () {
        select(button.getAttribute("data-key"));
      });
    });
    el.root.querySelector('[data-action="back"]').addEventListener("click", function () {
      move(-1);
    });
    el.root.querySelector('[data-action="next"]').addEventListener("click", function () {
      move(1);
    });
    el.root.querySelector('[data-action="submit"]').addEventListener("click", function () {
      submit(false);
    });
  }

  function select(key) {
    if (state.phase !== "running") return;
    var item = state.items[state.index];
    if (!item.options.some(function (option) { return option.key === key; })) return;

    state.answers[item.id] = key;
    Array.prototype.forEach.call(el.root.querySelectorAll(".cc-option"), function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-key") === key));
    });
  }

  function move(delta) {
    if (state.phase !== "running") return;
    var next = state.index + delta;
    if (next < 0 || next >= state.items.length) return;
    state.index = next;
    renderExam();
    var first = el.root.querySelector(".cc-option");
    if (first) first.focus();
    announce("Question " + (state.index + 1) + " of " + state.items.length + ". " + state.items[state.index].stem);
  }

  /* --- Scoring ------------------------------------------------------------ */

  /** Did the candidate actually reach this item and choose an option? */
  function isAnswered(item) {
    return Object.prototype.hasOwnProperty.call(state.answers, item.id);
  }

  /**
   * Score the current paper. Returns the raw counts, the scaled /1000 score (the raw fraction
   * mapped linearly onto the scale), the pass verdict and a per-domain correct/total breakdown.
   *
   * Two kinds of not-correct, kept deliberately separate (review finding 1):
   *   - MISSED: the candidate reached the item, chose an option and was wrong.
   *   - UNREACHED: the clock ran out (or the paper was submitted early) before the item was seen.
   * Both count against the 700/1000 scaled score, exactly as a real paper would score them, so
   * `total` stays the length of the whole form. Only `missed` feeds the review queue and the
   * per-domain progress counters; see submit().
   */
  function score() {
    var byDomain = {};
    for (var n = 1; n <= 5; n += 1) byDomain[n] = { correct: 0, total: 0 };

    var correct = 0;
    var missed = [];
    var unreached = [];

    state.items.forEach(function (item) {
      var answered = isAnswered(item);
      var chosen = answered ? state.answers[item.id] : null;
      var isCorrect = answered && chosen === item.answer;
      byDomain[item.domain].total += 1;
      if (isCorrect) {
        byDomain[item.domain].correct += 1;
        correct += 1;
      } else if (answered) {
        missed.push({ item: item, chosen: chosen });
      } else {
        unreached.push(item);
      }
    });

    var total = state.items.length;
    var scaled = total > 0 ? Math.round((correct / total) * MAX_SCORE) : 0;

    return {
      correct: correct,
      total: total,
      answered: Object.keys(state.answers).length,
      scaled: scaled,
      passed: scaled >= PASS_SCORE,
      byDomain: byDomain,
      missed: missed,
      unreached: unreached
    };
  }

  function submit(auto) {
    if (state.phase !== "running") return;
    state.phase = "done";
    if (state.tick) global.clearInterval(state.tick);
    state.tick = null;

    var result = score();

    /*
     * Feed progress and the missed set with the items the candidate ACTUALLY ANSWERED only.
     * An unreached item is not a mistake: recording it would put a question the candidate has
     * never seen into the review queue and add a phantom wrong answer to the per-domain counters,
     * so "Review mistakes (N)" would stop meaning "what you got wrong". The scaled score above
     * still counts those items as not-correct.
     *
     * Hearts are deliberately not touched in mock mode: a mock is a full paper that must run to
     * its own end, so a run of wrong answers may not shorten it. progress.js keeps hearts as a
     * lesson-level signal; { hearts: false } opts this paper out of them.
     */
    state.items.forEach(function (item) {
      if (!isAnswered(item)) return;
      var isCorrect = state.answers[item.id] === item.answer;
      CC_STORE.recordAnswer(item, isCorrect);
      if (global.CC_PROGRESS && typeof global.CC_PROGRESS.recordAnswer === "function") {
        global.CC_PROGRESS.recordAnswer(item, isCorrect, { hearts: false });
      }
    });

    renderResult(result, auto);
    if (global.CC_SOUND && typeof global.CC_SOUND.play === "function") {
      global.CC_SOUND.play(result.passed ? "correct" : "incorrect");
    }
  }

  function breakdownHTML(byDomain) {
    var rows = "";
    for (var n = 1; n <= 5; n += 1) {
      var row = byDomain[n];
      var pct = row.total > 0 ? Math.round((row.correct / row.total) * 100) + "%" : "\u2014";
      rows +=
        "<tr>" +
        '<th scope="row" class="text-left font-normal py-1 pr-4">Domain ' +
        n +
        " \u2014 " +
        escapeHTML(domainTitle(n)) +
        "</th>" +
        '<td class="py-1 pr-4 text-right">' +
        row.correct +
        " / " +
        row.total +
        "</td>" +
        '<td class="py-1 text-right">' +
        pct +
        "</td>" +
        '<td class="py-1 pl-4">' +
        (row.total > 0
          ? '<a class="underline" style="color:var(--cc-accent)" href="learn.html?domain=' + n + '">Revise</a>'
          : "") +
        "</td>" +
        "</tr>";
    }

    return (
      '<table class="w-full text-sm mt-2">' +
      '<caption class="cc-sr-only">Correct answers per domain</caption>' +
      "<thead><tr>" +
      '<th scope="col" class="text-left pb-1 pr-4">Domain</th>' +
      '<th scope="col" class="text-right pb-1 pr-4">Correct</th>' +
      '<th scope="col" class="text-right pb-1">Share</th>' +
      '<th scope="col" class="pb-1 pl-4"><span class="cc-sr-only">Revise</span></th>' +
      "</tr></thead><tbody>" +
      rows +
      "</tbody></table>"
    );
  }

  function missedHTML(missed) {
    if (missed.length === 0) {
      return '<p class="mt-2">You missed nothing on this paper.</p>';
    }

    return missed
      .map(function (entry) {
        var item = entry.item;
        var options = item.options
          .map(function (option) {
            var right = option.key === item.answer;
            return (
              '<li class="cc-explanation ' +
              (right ? "cc-explanation--correct" : "cc-explanation--incorrect") +
              '"><strong>' +
              icon(right ? "check" : "cross") +
              escapeHTML(option.key) +
              " \u2014 " +
              (right ? "correct" : "incorrect") +
              (option.key === entry.chosen ? " (your answer)" : "") +
              ":</strong> " +
              escapeHTML(option.text) +
              " \u2014 " +
              escapeHTML(option.explanation) +
              "</li>"
            );
          })
          .join("");

        var sources = (item.sourceNotes || [])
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
          .join("");

        return (
          '<li class="cc-card p-4">' +
          '<p class="text-sm" style="color:var(--cc-text-muted)">' +
          escapeHTML(item.id) +
          " \u00b7 Objective " +
          escapeHTML(item.objectiveRef) +
          "</p>" +
          '<h4 class="cc-stem font-semibold mt-1 mb-2">' +
          escapeHTML(item.stem) +
          "</h4>" +
          '<ul class="list-none p-0 space-y-1">' +
          options +
          "</ul>" +
          (sources
            ? '<div class="mt-2 text-sm"><p class="font-semibold">Where this comes from</p><ul class="list-disc pl-5">' +
              sources +
              "</ul></div>"
            : "") +
          "</li>"
        );
      })
      .join("");
  }

  function renderResult(result, auto) {
    el.root.innerHTML =
      '<div class="cc-card p-5">' +
      '<h2 class="text-xl font-bold mb-1 cc-icon-inline">' +
      '<span class="' +
      (result.passed ? "cc-verdict--correct" : "cc-verdict--incorrect") +
      '">' +
      icon(result.passed ? "check" : "cross") +
      "</span>" +
      (result.passed ? "Pass on this form" : "Below the pass mark on this form") +
      "</h2>" +
      (auto ? '<p class="mb-2"><strong>Time ran out, so the paper was submitted for you.</strong></p>' : "") +
      '<p class="cc-title my-3 tabular-nums ' +
      (result.passed ? "cc-verdict--correct" : "cc-verdict--incorrect") +
      '">' +
      result.scaled +
      " / " +
      MAX_SCORE +
      "</p>" +
      '<p class="mb-3">Pass mark <strong>' +
      PASS_SCORE +
      " / " +
      MAX_SCORE +
      "</strong> \u00b7 " +
      result.correct +
      " of " +
      result.total +
      " questions correct \u00b7 " +
      (result.passed
        ? result.scaled - PASS_SCORE + " points above the line"
        : PASS_SCORE - result.scaled + " points below the line") +
      "</p>" +
      '<p class="text-sm" style="color:var(--cc-text-muted)">The real CC exam is computerized adaptive testing, so its ' +
      "scaled score is not a straight percentage. This fixed form maps your raw fraction onto the same 1000-point scale " +
      "as an approximation only.</p>" +
      "</div>" +
      '<div class="cc-card p-5 mt-4">' +
      '<h3 class="text-lg font-semibold">Per-domain breakdown</h3>' +
      breakdownHTML(result.byDomain) +
      "</div>" +
      '<div class="cc-card p-5 mt-4">' +
      '<h3 class="text-lg font-semibold">Everything you missed</h3>' +
      '<p class="text-sm" style="color:var(--cc-text-muted)">All ' +
      result.missed.length +
      " answered wrongly, added to your review queue with every option explained." +
      (result.unreached.length > 0
        ? " The " +
          result.unreached.length +
          " question" +
          (result.unreached.length === 1 ? "" : "s") +
          " you never reached scored as not-correct on the " +
          MAX_SCORE +
          "-point scale above, but are not treated as mistakes: they stay out of your review queue " +
          "and out of your per-domain progress."
        : "") +
      "</p>" +
      "</div>" +
      '<ul class="list-none p-0 space-y-3 mt-3">' +
      missedHTML(result.missed) +
      "</ul>" +
      '<div class="flex flex-wrap gap-2 mt-4">' +
      '<a class="cc-btn" href="quiz.html?mode=missed">Drill what you missed</a>' +
      '<a class="cc-btn cc-btn--ghost" href="' +
      escapeHTML(global.location.pathname + global.location.search) +
      '">Sit another mock</a>' +
      '<a class="cc-btn cc-btn--ghost" href="index.html">Back to the domain list</a>' +
      "</div>";

    announce(
      "Exam submitted. " +
        result.scaled +
        " out of " +
        MAX_SCORE +
        ", pass mark " +
        PASS_SCORE +
        ". " +
        result.correct +
        " of " +
        result.total +
        " correct."
    );
    el.root.querySelector("h2").setAttribute("tabindex", "-1");
    el.root.querySelector("h2").focus();
  }

  /* --- Keyboard ------------------------------------------------------------ */

  function onKeyDown(event) {
    if (state.phase !== "running") return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    var tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    var item = state.items[state.index];
    if (!item) return;

    if (event.key >= "1" && event.key <= "5") {
      var option = item.options[Number(event.key) - 1];
      if (option) {
        event.preventDefault();
        select(option.key);
        var button = el.root.querySelector('.cc-option[data-key="' + option.key + '"]');
        if (button) button.focus();
      }
      return;
    }

    if (event.key === "Enter") {
      if (tag === "A" || tag === "BUTTON") return; /* let the focused control act natively */
      event.preventDefault();
      move(1);
    }
  }

  function init() {
    el.root = document.getElementById("cc-mock");
    el.live = document.getElementById("cc-live");
    if (!el.root) return;

    renderIntro();
    document.addEventListener("keydown", onKeyDown);
  }

  /* `state` is exposed so tools/smoke.mjs can seat a part-finished paper and submit it. */
  global.CC_MOCK = {
    init: init,
    start: start,
    score: score,
    submit: submit,
    isAnswered: isAnswered,
    state: state,
    WEIGHTS: WEIGHTS
  };
})(window);
