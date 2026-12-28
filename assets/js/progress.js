/*
 * assets/js/progress.js — XP, the daily streak, hearts and per-objective completion.
 *
 * Every piece of state goes through assets/js/storage.js (key cc.v1.streak, which already holds
 * days / lastStudyDate / xp and is extended here with hearts and the current answer run). Nothing
 * here touches localStorage directly and nothing here is required for the quiz to work: quiz.js and
 * mock.js call CC_PROGRESS.recordAnswer() only if this file is loaded.
 *
 * Hearts are deliberately NON-PUNITIVE. They exist to make a run of wrong answers visible, not to
 * lock anyone out: a lesson starts with a full set, losing the last one refills it immediately with
 * an encouraging note, and nothing is ever gated on them. The exam is in days, not weeks; a
 * study tool that blocks study is a bug.
 *
 * Hearts in MOCK MODE: there are none. A mock is a full paper that has to run to its own end, so
 * mock.js calls recordAnswer(item, isCorrect, { hearts: false }) and the heart count is left
 * untouched for the whole sitting. XP and the daily streak still accrue, because sitting a paper is
 * study. Hearts stay a lesson-level signal and never a reason a mock ends early.
 *
 * Page contract (all optional mounts): #cc-progress-strip (XP / streak / hearts),
 * #cc-progress-path (per-domain objective completion), #cc-review-entry ("Review mistakes (N)").
 */
var CC_PROGRESS = (function (global) {
  "use strict";

  var XP_PER_CORRECT = 10;
  var XP_RUN_BONUS = 15; /* awarded every RUN_FOR_BONUS consecutive correct answers */
  var RUN_FOR_BONUS = 5;
  var MAX_HEARTS = 5;

  /** Local calendar date as YYYY-MM-DD. Local, not UTC: the streak follows the user's own day. */
  function today(date) {
    var d = date || new Date();
    var month = String(d.getMonth() + 1);
    var day = String(d.getDate());
    return d.getFullYear() + "-" + (month.length < 2 ? "0" + month : month) + "-" + (day.length < 2 ? "0" + day : day);
  }

  function yesterdayOf(dateString) {
    var parts = String(dateString).split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() - 1);
    return today(d);
  }

  function store() {
    return global.CC_STORE;
  }

  /** The persisted progression state, with the FEAT-005 fields defaulted in. */
  function state() {
    var s = store() ? store().get("streak") : {};
    return {
      days: typeof s.days === "number" ? s.days : 0,
      lastStudyDate: s.lastStudyDate || null,
      xp: typeof s.xp === "number" ? s.xp : 0,
      hearts: typeof s.hearts === "number" ? s.hearts : MAX_HEARTS,
      run: typeof s.run === "number" ? s.run : 0
    };
  }

  function save(next) {
    if (store()) store().set("streak", next);
    return next;
  }

  /** Start (or restart) a lesson: hearts back to full, answer run reset. */
  function startLesson() {
    var next = state();
    next.hearts = MAX_HEARTS;
    next.run = 0;
    save(next);
    render();
    return next;
  }

  /**
   * Record one answered item. Returns { xp, xpGained, hearts, heartsRefilled, run, runBonus,
   * days, streakAdvanced } so a caller can celebrate without re-reading the store.
   *
   * options.hearts === false leaves the heart count alone, which is what mock.js passes: hearts are
   * a lesson signal and a full paper must not be shortened or coloured by them.
   */
  function recordAnswer(item, isCorrect, options) {
    var trackHearts = !(options && options.hearts === false);
    var next = state();
    var result = {
      xpGained: 0,
      runBonus: false,
      heartsRefilled: false,
      streakAdvanced: false
    };

    var day = today();
    if (next.lastStudyDate !== day) {
      next.days = next.lastStudyDate && yesterdayOf(day) === next.lastStudyDate ? next.days + 1 : 1;
      next.lastStudyDate = day;
      result.streakAdvanced = true;
    }

    if (isCorrect) {
      next.xp += XP_PER_CORRECT;
      result.xpGained = XP_PER_CORRECT;
      next.run += 1;
      if (next.run % RUN_FOR_BONUS === 0) {
        next.xp += XP_RUN_BONUS;
        result.xpGained += XP_RUN_BONUS;
        result.runBonus = true;
      }
    } else {
      next.run = 0;
      if (trackHearts) {
        next.hearts -= 1;
        if (next.hearts <= 0) {
          /* Non-punitive refill: never a lockout, never a wait. */
          next.hearts = MAX_HEARTS;
          result.heartsRefilled = true;
        }
      }
    }

    save(next);
    render();
    if (result.xpGained > 0) bumpXP();

    result.xp = next.xp;
    result.hearts = next.hearts;
    result.run = next.run;
    result.days = next.days;

    if (result.runBonus && global.CC_SOUND && typeof global.CC_SOUND.play === "function") {
      global.CC_SOUND.play("streak");
    }
    return result;
  }

  /* --- Per-objective completion ------------------------------------------ */

  /**
   * Completion per objective of one domain: how many of its items have ever been answered
   * correctly. Needs assets/js/bank.js and data/outline.js on the page.
   */
  function objectiveCompletion(domainNumber) {
    var outline = (global.CC_OUTLINE || []).filter(function (domain) {
      return domain.number === domainNumber;
    })[0];
    if (!outline || !global.CC_BANK || !store()) return [];

    var items = store().get("progress").items || {};
    return outline.objectives.map(function (objective) {
      var pool = global.CC_BANK.byObjective(objective.id);
      var done = pool.filter(function (item) {
        var entry = items[item.id];
        return entry && entry.correct > 0;
      }).length;
      return { id: objective.id, title: objective.title, total: pool.length, done: done };
    });
  }

  /** Completion across a whole domain: items answered correctly at least once, out of the bank. */
  function domainCompletion(domainNumber) {
    return objectiveCompletion(domainNumber).reduce(
      function (acc, objective) {
        acc.done += objective.done;
        acc.total += objective.total;
        return acc;
      },
      { done: 0, total: 0 }
    );
  }

  /* --- Rendering ---------------------------------------------------------- */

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

  function heartsHTML(count) {
    var full = "";
    for (var i = 0; i < MAX_HEARTS; i += 1) {
      full += i < count ? icon("heart") || "\u2665" : icon("heartOutline") || "\u2661";
    }
    return full;
  }

  /** XP, daily streak and hearts, into #cc-progress-strip if the page has one. */
  function renderStrip() {
    var mount = document.getElementById("cc-progress-strip");
    if (!mount) return;
    var s = state();

    mount.className = "cc-card cc-strip";
    mount.innerHTML =
      '<p class="cc-strip-cell">' + icon("bolt") +
      '<span data-xp class="cc-meta font-semibold" style="color:var(--cc-text)">' + s.xp + " XP</span> earned</p>" +
      '<p class="cc-strip-cell">' + icon("flame") +
      '<span class="cc-meta font-semibold" style="color:var(--cc-text)">' + s.days + "</span> day" + (s.days === 1 ? "" : "s") +
      " in a row</p>" +
      '<p class="cc-strip-cell"><span class="cc-hearts" aria-hidden="true">' + heartsHTML(s.hearts) + "</span> " +
      '<span class="cc-sr-only">' + s.hearts + " of " + MAX_HEARTS + " hearts remaining. </span>" +
      "hearts this lesson</p>";
  }

  /**
   * A 300ms lift on the XP number after XP is earned. CSS `animation: none` does not stop
   * element.animate(), so this checks reduced motion and the in-site Effects toggle itself, and
   * every call is guarded because tools/smoke.mjs runs this file against a stub document.
   */
  function bumpXP() {
    var body = typeof document !== "undefined" ? document.body : null;
    if (!body || (body.classList && body.classList.contains("cc-reduced-effects"))) return;
    if (typeof global.matchMedia !== "function") return;
    if (global.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var mount = document.getElementById("cc-progress-strip");
    var xp = mount && typeof mount.querySelector === "function" ? mount.querySelector("[data-xp]") : null;
    if (!xp || typeof xp.animate !== "function") return;
    xp.animate([{ transform: "translateY(-4px)" }, { transform: "none" }], {
      duration: 300,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)"
    });
  }

  /** The per-domain progress path, into #cc-progress-path if the page has one. */
  function renderPath() {
    var mount = document.getElementById("cc-progress-path");
    if (!mount || !global.CC_OUTLINE) return;

    mount.innerHTML = (global.CC_OUTLINE || [])
      .map(function (domain) {
        var done = domainCompletion(domain.number);
        var pct = done.total ? Math.round((done.done / done.total) * 100) : 0;
        var objectiveList = objectiveCompletion(domain.number);
        var complete = objectiveList.filter(function (objective) {
          return objective.total > 0 && objective.done >= objective.total;
        }).length;
        var objectives = objectiveList
          .map(function (objective) {
            var label = objective.id + " " + objective.title + ": " + objective.done + " of " + objective.total;
            return (
              '<li><a class="underline" style="color:var(--cc-accent)" href="quiz.html?objective=' +
              escapeHTML(objective.id) +
              '">' +
              escapeHTML(label) +
              "</a></li>"
            );
          })
          .join("");

        return (
          '<li class="cc-card p-4">' +
          '<h3 class="font-semibold">Domain ' + domain.number + " \u2014 " + escapeHTML(domain.title) + "</h3>" +
          '<p class="text-sm" style="color:var(--cc-text-muted)">' +
          done.done + " of " + done.total + " questions answered correctly at least once (" + pct + "%)</p>" +
          '<div class="mt-2 h-2 rounded" style="background:var(--cc-surface-raised)">' +
          '<div class="h-2 rounded" style="width:' + pct + '%;background:var(--cc-accent)"></div>' +
          "</div>" +
          '<details class="mt-2 text-sm"><summary class="cursor-pointer">Objectives (' +
          complete + " of " + objectiveList.length + " complete)</summary>" +
          '<ul class="mt-2 list-disc pl-5 space-y-1">' + objectives + "</ul>" +
          "</details>" +
          "</li>"
        );
      })
      .join("");
  }

  /** The "Review mistakes (N)" entry, into #cc-review-entry if the page has one. */
  function renderReviewEntry() {
    var mount = document.getElementById("cc-review-entry");
    if (!mount || !store()) return;
    var count = store().missedIds().length;

    mount.innerHTML =
      '<div class="cc-card p-4">' +
      '<h3 class="text-lg font-semibold">Review mistakes (' + count + ")</h3>" +
      '<p class="text-sm mb-3" style="color:var(--cc-text-muted)">' +
      (count === 0
        ? "Nothing here yet. Any question you answer wrongly joins this queue, and leaves it once you answer it correctly twice in a row."
        : "Questions you answered wrongly. A question leaves this queue only after you answer it correctly twice in a row.") +
      "</p>" +
      (count === 0
        ? '<span class="cc-meta">Empty queue</span>'
        : '<a class="cc-btn" href="quiz.html?mode=missed">Review these ' + count + " now</a>") +
      "</div>";
  }

  /** Re-render whichever of the three mounts the current page has. */
  function render() {
    renderStrip();
    renderPath();
    renderReviewEntry();
  }

  return {
    XP_PER_CORRECT: XP_PER_CORRECT,
    XP_RUN_BONUS: XP_RUN_BONUS,
    RUN_FOR_BONUS: RUN_FOR_BONUS,
    MAX_HEARTS: MAX_HEARTS,
    today: today,
    state: state,
    startLesson: startLesson,
    recordAnswer: recordAnswer,
    objectiveCompletion: objectiveCompletion,
    domainCompletion: domainCompletion,
    render: render,
    renderStrip: renderStrip,
    renderPath: renderPath,
    renderReviewEntry: renderReviewEntry
  };
})(typeof window !== "undefined" ? window : globalThis);

if (typeof window !== "undefined") {
  window.CC_PROGRESS = CC_PROGRESS;
}
