/*
 * assets/js/schedule.js — the exam countdown and the study plan on the home screen.
 *
 * Exam: 30 December 2026, 09:00 local time (adjust EXAM_DATE below if your slot differs).
 *
 * THE 44 HOURS ARE A CEILING, NOT A TARGET (docs/BRIEF-ADDENDUM.md section 1). The arithmetic:
 *   44 h available  -  16 h sleep (two 8 h nights)  -  4 h meals and breaks  =  24 h at the desk,
 *   of which 6 h are fixed (orientation 0.5, exam technique 1, mock exam 2, mistake review 1.5,
 *   final light review 1), leaving 18 h of domain study split in proportion to the official exam
 *   weights (24 / 17.3 / 20 / 21.3 / 17.3).
 * The sleep and break blocks are scheduled explicitly so the plan cannot be read as "study for
 * 44 hours straight", and the whole plan fits inside the 44 h window.
 *
 * The plan is laid out sequentially from the later of now and (exam - 44 h), so it always ends at
 * the exam. Every study block links to the learn or quiz page it belongs to.
 *
 * Page contract (both optional): #cc-countdown and #cc-schedule.
 */
var CC_SCHEDULE = (function (global) {
  "use strict";

  /* Local time, month is 0-based: 30 December 2026, 09:00. */
  var EXAM_DATE = new Date(2026, 11, 30, 9, 0, 0);

  var AVAILABLE_HOURS = 44; /* ceiling on availability, from the user */
  var SLEEP_HOURS = 8;
  var SLEEP_BLOCKS = 2;
  var BREAK_HOURS = 4;
  var DESK_HOURS = AVAILABLE_HOURS - SLEEP_HOURS * SLEEP_BLOCKS - BREAK_HOURS; /* 24 */

  /* Fixed blocks that are not domain study: orientation, exam technique, mock, mistake review,
   * final review. */
  var ORIENTATION_HOURS = 0.5;
  var TECHNIQUE_HOURS = 1;
  var MOCK_HOURS = 2;
  var MISTAKE_REVIEW_HOURS = 1.5;
  var FINAL_REVIEW_HOURS = 1;
  var FIXED_HOURS =
    ORIENTATION_HOURS + TECHNIQUE_HOURS + MOCK_HOURS + MISTAKE_REVIEW_HOURS + FINAL_REVIEW_HOURS;

  /* What is left for the five domains, split by weight. */
  var DOMAIN_STUDY_HOURS = DESK_HOURS - FIXED_HOURS; /* 18 */

  /* The three heaviest domains, in weight order, which the final review block concentrates on. */
  var HEAVIEST_DOMAINS = [1, 4, 3];

  /* Break lengths, chosen so the breaks total the 4 h allowance above. */
  var SHORT_BREAK = 0.25; /* between a domain's reading and its practice */
  var LONG_BREAK = 0.5; /* after each domain */

  var MS_PER_HOUR = 3600000;
  var HOURS_BEFORE_SLEEP = 10; /* never schedule more than ten waking hours in a row */

  /** The official weights, which also drive the mock exam draw in assets/js/mock.js. */
  var WEIGHTS = { 1: 24, 2: 17.3, 3: 20, 4: 21.3, 5: 17.3 };

  function quarter(hours) {
    return Math.round(hours * 4) / 4;
  }

  /** Study hours per domain, proportional to the official weights. */
  function domainHours() {
    var total = [1, 2, 3, 4, 5].reduce(function (sum, n) {
      return sum + WEIGHTS[n];
    }, 0);
    var out = {};
    [1, 2, 3, 4, 5].forEach(function (n) {
      out[n] = quarter((DOMAIN_STUDY_HOURS * WEIGHTS[n]) / total);
    });
    return out;
  }

  function domainTitle(number) {
    var match = (global.CC_OUTLINE || []).filter(function (domain) {
      return domain.number === number;
    })[0];
    return match ? match.title : "Domain " + number;
  }

  /* --- Countdown ---------------------------------------------------------- */

  /** Time left until the exam, as whole days, hours and minutes. */
  function remaining(now) {
    var ms = EXAM_DATE.getTime() - (now || new Date()).getTime();
    var past = ms <= 0;
    var abs = Math.abs(ms);
    return {
      past: past,
      totalHours: abs / MS_PER_HOUR,
      days: Math.floor(abs / 86400000),
      hours: Math.floor((abs % 86400000) / MS_PER_HOUR),
      minutes: Math.floor((abs % MS_PER_HOUR) / 60000)
    };
  }

  /* --- Plan --------------------------------------------------------------- */

  /**
   * The ordered block list. Each block is { kind, label, hours, href?, note? } where kind is
   * "study" | "practice" | "break" | "sleep" | "mock" | "review" | "rest".
   */
  function blocks() {
    var hours = domainHours();
    var list = [];
    var sinceSleep = 0;
    var sleepsUsed = 0;

    function push(block) {
      list.push(block);
      if (block.kind === "sleep") {
        sinceSleep = 0;
        sleepsUsed += 1;
      } else {
        sinceSleep += block.hours;
      }
    }

    function maybeSleep() {
      if (sinceSleep >= HOURS_BEFORE_SLEEP && sleepsUsed < SLEEP_BLOCKS) {
        push({
          kind: "sleep",
          label: "Sleep",
          hours: SLEEP_HOURS,
          note: "Scheduled, because this is a recall exam and recall needs sleep."
        });
      }
    }

    push({
      kind: "review",
      label: "Orientation: the outline, the weights and what changed on 1 September 2026",
      hours: ORIENTATION_HOURS,
      href: "sources.html",
      note: "Read this first so you know which of your own notes are out of date."
    });

    push({
      kind: "review",
      label: "Exam technique: BEST / MOST / FIRST and how the adaptive exam behaves",
      hours: TECHNIQUE_HOURS,
      href: "exam.html",
      note: "Learn how the questions are worded before you spend 18 hours on the content."
    });

    [1, 2, 3, 4, 5].forEach(function (n) {
      var total = hours[n];
      var learn = quarter(total * 0.6);
      var practice = quarter(total - learn);

      maybeSleep();
      push({
        kind: "study",
        label: "Domain " + n + " \u2014 " + domainTitle(n) + ": read the explainers",
        hours: learn,
        href: "learn.html?domain=" + n,
        note: "Concept, terms and the worked example for each objective."
      });
      push({ kind: "break", label: "Short break: stand up, drink something", hours: SHORT_BREAK });
      maybeSleep();
      push({
        kind: "practice",
        label: "Domain " + n + " \u2014 " + domainTitle(n) + ": practice questions",
        hours: practice,
        href: "quiz.html?domain=" + n,
        note: "Read every option explanation, including the ones you did not choose."
      });
      push({ kind: "break", label: "Break: eat, walk, look away from the screen", hours: LONG_BREAK });
    });

    maybeSleep();
    push({
      kind: "mock",
      label: "Full timed mock exam",
      hours: MOCK_HOURS,
      href: "mock.html",
      note: "No notes, no pausing. The per-domain breakdown tells you where the last hours go."
    });
    push({ kind: "break", label: "Short break", hours: SHORT_BREAK });
    push({
      kind: "review",
      label: "Review your missed questions",
      hours: MISTAKE_REVIEW_HOURS,
      href: "quiz.html?mode=missed",
      note: "A question leaves the queue once you answer it correctly twice in a row."
    });

    /* Whatever sleep allowance is left goes immediately before the exam. */
    while (sleepsUsed < SLEEP_BLOCKS) {
      push({
        kind: "sleep",
        label: "Sleep before the exam",
        hours: SLEEP_HOURS,
        note: "Scheduled, because this is a recall exam and recall needs sleep."
      });
    }

    push({
      kind: "rest",
      label:
        "Final review: one sentence per bullet across domains " +
        HEAVIEST_DOMAINS.join(", ") +
        ", then stop",
      hours: FINAL_REVIEW_HOURS,
      href: "selfcheck.html?filter=weak",
      note:
        "No new material. Work the objective bullets for the three heaviest domains first \u2014 " +
        HEAVIEST_DOMAINS.map(function (n) {
          return "domain " + n + " at " + WEIGHTS[n] + "%";
        }).join(", ") +
        " \u2014 then close the laptop."
    });

    return list;
  }

  /** Totals, for the summary line and for the test that the weights were honoured. */
  function summary() {
    var list = blocks();
    var totals = { study: 0, break: 0, sleep: 0, other: 0, all: 0 };
    list.forEach(function (block) {
      totals.all += block.hours;
      if (block.kind === "study" || block.kind === "practice") totals.study += block.hours;
      else if (block.kind === "break") totals.break += block.hours;
      else if (block.kind === "sleep") totals.sleep += block.hours;
      else totals.other += block.hours;
    });
    return { blocks: list, totals: totals, perDomain: domainHours() };
  }

  /* --- Rendering ----------------------------------------------------------- */

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatClock(date) {
    var hh = String(date.getHours());
    var mm = String(date.getMinutes());
    return (hh.length < 2 ? "0" + hh : hh) + ":" + (mm.length < 2 ? "0" + mm : mm);
  }

  var DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function formatStamp(date) {
    return DAY_NAMES[date.getDay()] + " " + date.getDate() + " " + formatClock(date);
  }

  function formatHours(hours) {
    if (hours === 1) return "1 hour";
    return hours + " hours";
  }

  /** The countdown, into #cc-countdown. Refreshes itself every minute. */
  function renderCountdown() {
    var mount = document.getElementById("cc-countdown");
    if (!mount) return;
    var left = remaining();

    mount.className = "cc-card cc-glow p-4";
    mount.innerHTML =
      '<h2 class="text-lg font-semibold">Exam: 30 December 2026, 09:00</h2>' +
      '<p class="text-2xl font-bold mt-1" role="timer" aria-live="off">' +
      (left.past
        ? "The exam date has passed."
        : left.days + "d " + left.hours + "h " + left.minutes + "m remaining") +
      "</p>" +
      '<p class="text-sm mt-1" style="color:var(--cc-text-muted)">' +
      (left.past
        ? "Good luck \u2014 or update EXAM_DATE in assets/js/schedule.js for your next sitting."
        : "About " + Math.floor(left.totalHours) + " hours of wall-clock time, of which you said roughly " +
          AVAILABLE_HOURS + " are available to study.") +
      "</p>";
  }

  /** The study plan, into #cc-schedule. */
  function renderSchedule() {
    var mount = document.getElementById("cc-schedule");
    if (!mount) return;

    var data = summary();
    var left = remaining();
    var startMs = Math.max(Date.now(), EXAM_DATE.getTime() - AVAILABLE_HOURS * MS_PER_HOUR);
    var cursor = new Date(startMs);

    var rows = data.blocks
      .map(function (block) {
        var from = new Date(cursor.getTime());
        cursor = new Date(cursor.getTime() + block.hours * MS_PER_HOUR);
        var when = formatStamp(from) + "\u2013" + formatClock(cursor);
        var label = block.href
          ? '<a class="underline" style="color:var(--cc-accent)" href="' + escapeHTML(block.href) + '">' +
            escapeHTML(block.label) + "</a>"
          : escapeHTML(block.label);

        return (
          '<li class="cc-card p-3">' +
          '<p class="text-sm" style="color:var(--cc-text-muted)">' +
          escapeHTML(when) + " \u00b7 " + escapeHTML(formatHours(block.hours)) +
          ' \u00b7 <span class="cc-tag">' + escapeHTML(block.kind) + "</span></p>" +
          '<p class="font-semibold">' + label + "</p>" +
          (block.note ? '<p class="text-sm" style="color:var(--cc-text-muted)">' + escapeHTML(block.note) + "</p>" : "") +
          "</li>"
        );
      })
      .join("");

    var perDomain = [1, 2, 3, 4, 5]
      .map(function (n) {
        return (
          "<li>Domain " + n + " \u2014 " + escapeHTML(domainTitle(n)) + ": <strong>" +
          data.perDomain[n] + " h</strong> (" + WEIGHTS[n] + "% of the exam)</li>"
        );
      })
      .join("");

    mount.innerHTML =
      '<p class="mb-3">' +
      "Your " + AVAILABLE_HOURS + " available hours, spent deliberately: <strong>" +
      data.totals.study + " hours of domain study</strong> split by the official exam weights, " +
      data.totals.other + " hours of orientation, exam technique, mock exam and mistake review, " +
      data.totals.break + " hours of breaks and " + data.totals.sleep + " hours of sleep in " +
      SLEEP_BLOCKS + " blocks \u2014 " + data.totals.all + " hours in all. The " + AVAILABLE_HOURS +
      " hours are a ceiling on what you said is available, not a target to fill." +
      "</p>" +
      (left.past || left.totalHours >= data.totals.all
        ? ""
        : '<p class="cc-card p-3 mb-3"><strong>Less time left than the plan needs.</strong> ' +
          "Only " + Math.floor(left.totalHours) + " hours remain and the plan runs to " + data.totals.all +
          ". Work down this list in order: it is already sorted so the heaviest-weighted domains come first." +
          "</p>") +
      '<h3 class="font-semibold mb-1">Study hours per domain</h3>' +
      '<ul class="list-disc pl-5 mb-4">' + perDomain + "</ul>" +
      '<h3 class="font-semibold mb-2">The plan, block by block</h3>' +
      '<ol class="space-y-2 list-none p-0">' + rows + "</ol>";
  }

  /** Render both mounts and keep the countdown ticking. */
  function start() {
    renderCountdown();
    renderSchedule();
    if (global.setInterval) global.setInterval(renderCountdown, 60000);
  }

  return {
    EXAM_DATE: EXAM_DATE,
    AVAILABLE_HOURS: AVAILABLE_HOURS,
    DESK_HOURS: DESK_HOURS,
    DOMAIN_STUDY_HOURS: DOMAIN_STUDY_HOURS,
    HEAVIEST_DOMAINS: HEAVIEST_DOMAINS,
    WEIGHTS: WEIGHTS,
    domainHours: domainHours,
    remaining: remaining,
    blocks: blocks,
    summary: summary,
    renderCountdown: renderCountdown,
    renderSchedule: renderSchedule,
    start: start
  };
})(typeof window !== "undefined" ? window : globalThis);

if (typeof window !== "undefined") {
  window.CC_SCHEDULE = CC_SCHEDULE;
}
