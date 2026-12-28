/*
 * assets/js/quiz.js — the quiz engine.
 *
 * One item at a time from a queue built from the URL:
 *   quiz.html?domain=1        all items in domain 1
 *   quiz.html?objective=4.3   all items for one objective
 *   quiz.html?mode=missed     the missed-question review queue from storage
 *   quiz.html?mode=managers   the BEST / MOST / FIRST "manager's answer" drill (tag managers-answer)
 *   quiz.html                 the whole bank
 * Optional &limit=10 caps the queue.
 *
 * Keyboard: 1-5 select an option, Enter submits, Enter again advances. On submit the engine
 * reveals the explanation for the correct option AND for every other option at once, and
 * announces the verdict through an aria-live="polite" region.
 */
(function (global) {
  "use strict";

  var state = {
    queue: [],
    index: 0,
    selected: null,
    submitted: false,
    correctCount: 0,
    answeredCount: 0,
    xpGained: 0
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

  function objectiveTitle(ref) {
    var found = "";
    (global.CC_OUTLINE || []).forEach(function (domain) {
      domain.objectives.forEach(function (objective) {
        if (objective.id === ref) found = objective.title;
      });
    });
    return found;
  }

  function buildQueue() {
    var q = params();
    var mode = q.get("mode");
    var domain = q.get("domain");
    var objective = q.get("objective");
    var limit = parseInt(q.get("limit"), 10);
    var items;
    var label;

    if (mode === "missed") {
      items = CC_BANK.byIds(CC_STORE.missedIds());
      label = "Review mistakes";
    } else if (mode === "managers") {
      items = CC_BANK.byTag("managers-answer");
      if (domain) {
        items = items.filter(function (item) {
          return item.domain === parseInt(domain, 10);
        });
      }
      label = "Manager's answer drill \u2014 BEST, MOST and FIRST" +
        (domain ? " (domain " + domain + ")" : "");
    } else if (objective) {
      items = CC_BANK.byObjective(objective);
      label = "Objective " + objective + (objectiveTitle(objective) ? " \u2014 " + objectiveTitle(objective) : "");
    } else if (domain) {
      items = CC_BANK.byDomain(parseInt(domain, 10));
      label = "Domain " + domain + domainTitleSuffix(parseInt(domain, 10));
    } else {
      items = CC_BANK.all();
      label = "All domains";
    }

    items = CC_BANK.shuffle(items);
    if (limit > 0) items = items.slice(0, limit);
    return { items: items, label: label };
  }

  function domainTitleSuffix(number) {
    var match = (global.CC_OUTLINE || []).filter(function (domain) {
      return domain.number === number;
    })[0];
    return match ? " \u2014 " + match.title : "";
  }

  function icon(n) {
    return (global.CC_ICONS && global.CC_ICONS[n]) || "";
  }

  function announce(message) {
    if (el.live) el.live.textContent = message;
  }

  function currentItem() {
    return state.queue[state.index];
  }

  function renderEmpty(label) {
    el.root.innerHTML =
      '<div class="cc-card p-5">' +
      "<h2 class=\"text-xl font-bold mb-2\">Nothing to practise yet</h2>" +
      '<p class="mb-3">No questions are available for <strong>' +
      escapeHTML(label) +
      "</strong> yet. More items are being added domain by domain.</p>" +
      '<a class="cc-btn inline-block" href="index.html">Back to the domain list</a>' +
      "</div>";
    announce("No questions are available for this selection.");
  }

  function renderItem() {
    var item = currentItem();
    if (!item) return renderSummary();

    state.selected = null;
    state.submitted = false;

    var newTag = (item.tags || []).indexOf("new-in-2026") !== -1
      ? ' <span class="cc-tag cc-tag--new">New in the Sept 2026 outline</span>'
      : "";
    var managerTag = (item.tags || []).indexOf("managers-answer") !== -1
      ? ' <span class="cc-tag">BEST / MOST / FIRST</span>'
      : "";

    var optionsHTML = item.options
      .map(function (option, i) {
        return (
          '<li><button type="button" class="cc-option" data-key="' +
          escapeHTML(option.key) +
          '" aria-pressed="false">' +
          '<span class="cc-option-key" aria-hidden="true">' +
          (i + 1) +
          "</span>" +
          '<span class="cc-option-text"><span class="cc-sr-only">Option ' +
          escapeHTML(option.key) +
          ": </span>" +
          escapeHTML(option.text) +
          "</span>" +
          "</button>" +
          '<div class="cc-explanation hidden" data-explanation="' +
          escapeHTML(option.key) +
          '" hidden></div></li>'
        );
      })
      .join("");

    el.root.innerHTML =
      '<div class="cc-card p-5">' +
      '<div class="cc-lesson-bar" aria-hidden="true"><span style="width:' +
      Math.round((state.index / state.queue.length) * 100) +
      "%;--from:" +
      Math.round((Math.max(0, state.index - 1) / state.queue.length) * 100) +
      '%"></span></div>' +
      '<p class="cc-meta">Question ' +
      (state.index + 1) +
      " of " +
      state.queue.length +
      " \u00b7 Objective " +
      escapeHTML(item.objectiveRef) +
      " \u00b7 " +
      escapeHTML(item.difficulty) +
      newTag +
      managerTag +
      "</p>" +
      '<h2 class="cc-stem text-lg font-semibold mt-2 mb-4" id="cc-question-stem">' +
      escapeHTML(item.stem) +
      "</h2>" +
      /* One four-way choice, not four independent toggles: the group is labelled by the stem so a
       * screen reader reads the question before the options. */
      '<ul class="space-y-2 list-none p-0" data-options role="group" aria-labelledby="cc-question-stem">' +
      optionsHTML +
      "</ul>" +
      '<div class="mt-3 hidden" data-rule hidden></div>' +
      '<div class="mt-2 hidden" data-sources hidden></div>' +
      '<p class="mt-3 text-sm" style="color:var(--cc-text-muted)">Press 1\u2013' +
      item.options.length +
      " to choose an answer, Enter to submit, then Enter again for the next question.</p>" +
      /* The bottom feedback sheet: sticky and opaque, holding the verdict and the two buttons. */
      '<div class="cc-sheet" data-sheet>' +
      '<div class="cc-sheet-verdict"><span data-verdict-icon aria-hidden="true"></span><p data-verdict></p></div>' +
      '<div class="cc-sheet-actions">' +
      '<button type="button" class="cc-btn" data-action="submit" disabled>Submit (Enter)</button>' +
      '<button type="button" class="cc-btn cc-btn--ghost hidden" data-action="next" hidden>Next (Enter)</button>' +
      "</div>" +
      "</div>" +
      "</div>";

    el.submit = el.root.querySelector('[data-action="submit"]');
    el.next = el.root.querySelector('[data-action="next"]');
    el.verdict = el.root.querySelector("[data-verdict]");
    el.verdictIcon = el.root.querySelector("[data-verdict-icon]");
    el.sheet = el.root.querySelector("[data-sheet]");
    el.rule = el.root.querySelector("[data-rule]");
    el.sources = el.root.querySelector("[data-sources]");

    Array.prototype.forEach.call(el.root.querySelectorAll(".cc-option"), function (button) {
      button.addEventListener("click", function () {
        select(button.getAttribute("data-key"));
      });
    });
    el.submit.addEventListener("click", submit);
    el.next.addEventListener("click", advance);

    announce("Question " + (state.index + 1) + " of " + state.queue.length + ". " + item.stem);
  }

  function select(key) {
    if (state.submitted) return;
    var item = currentItem();
    if (!item.options.some(function (o) { return o.key === key; })) return;

    state.selected = key;
    Array.prototype.forEach.call(el.root.querySelectorAll(".cc-option"), function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-key") === key));
    });
    el.submit.disabled = false;
  }

  function submit() {
    if (state.submitted || !state.selected) return;
    var item = currentItem();
    var isCorrect = state.selected === item.answer;

    state.submitted = true;
    state.answeredCount += 1;
    if (isCorrect) state.correctCount += 1;

    item.options.forEach(function (option) {
      var button = el.root.querySelector('.cc-option[data-key="' + option.key + '"]');
      var box = el.root.querySelector('[data-explanation="' + option.key + '"]');
      var right = option.key === item.answer;

      button.disabled = true;
      button.setAttribute("data-state", right ? "correct" : "incorrect");
      /* Colour never alone: the right answer and the chosen one also get an icon and a label. */
      if (right || option.key === state.selected) {
        button.insertAdjacentHTML(
          "beforeend",
          '<span class="cc-option-verdict">' +
            icon(right ? "check" : "cross") +
            (right ? "Correct answer" : "Your answer") +
            "</span>"
        );
      }

      box.className = "cc-explanation " + (right ? "cc-explanation--correct" : "cc-explanation--incorrect");
      box.hidden = false;
      box.innerHTML =
        "<strong>" +
        icon(right ? "check" : "cross") +
        escapeHTML(option.key) +
        " \u2014 " +
        (right ? "correct" : "incorrect") +
        (option.key === state.selected ? " (your answer)" : "") +
        ":</strong> " +
        escapeHTML(option.explanation);
    });

    el.verdict.className = "cc-verdict " + (isCorrect ? "cc-verdict--correct" : "cc-verdict--incorrect");
    el.sheet.setAttribute("data-state", isCorrect ? "correct" : "incorrect");
    el.verdictIcon.innerHTML = icon(isCorrect ? "check" : "cross");
    el.verdict.textContent = isCorrect
      ? "Correct. " + item.answer + " is the right answer."
      : "Incorrect. You chose " + state.selected + "; the right answer is " + item.answer + ".";

    /* The reasoning rule behind a BEST / MOST / FIRST item: why this answer outranks the others. */
    if (el.rule && item.reasoningRule) {
      el.rule.hidden = false;
      el.rule.className = "mt-3 cc-explanation cc-explanation--correct";
      el.rule.innerHTML =
        "<strong>The rule behind it:</strong> " +
        escapeHTML(item.reasoningRule) +
        ' <a class="underline" style="color:var(--cc-accent)" href="exam.html#ordering">The full ordering ladder</a>.';
    }

    el.sources.hidden = false;
    el.sources.className = "mt-2 text-sm";
    el.sources.innerHTML =
      '<p class="font-semibold">Where this comes from</p><ul class="list-disc pl-5">' +
      (item.sourceNotes || [])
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
      "</ul>";

    CC_STORE.recordAnswer(item, isCorrect);
    if (global.CC_PROGRESS && typeof global.CC_PROGRESS.recordAnswer === "function") {
      /* XP, the daily streak and hearts. The streak cue, if any, is played by progress.js. */
      var res = global.CC_PROGRESS.recordAnswer(item, isCorrect);
      if (res && typeof res === "object" && typeof res.xpGained === "number") state.xpGained += res.xpGained;
    }
    if (global.CC_SOUND && typeof global.CC_SOUND.play === "function") {
      global.CC_SOUND.play(isCorrect ? "correct" : "incorrect");
    }

    el.submit.hidden = true;
    el.submit.classList.add("hidden");
    el.next.hidden = false;
    el.next.classList.remove("hidden");
    el.next.textContent = state.index + 1 < state.queue.length ? "Next (Enter)" : "See results (Enter)";
    el.next.focus();

    announce(
      el.verdict.textContent +
        " Explanations for all " +
        item.options.length +
        " options are now shown below each option."
    );
  }

  function advance() {
    if (!state.submitted) return;
    state.index += 1;
    if (state.index >= state.queue.length) {
      renderSummary();
      return;
    }
    renderItem();
    var first = el.root.querySelector(".cc-option");
    if (first) first.focus();
  }

  function renderSummary() {
    var pct = state.answeredCount
      ? Math.round((state.correctCount / state.answeredCount) * 100)
      : 0;
    var days = global.CC_PROGRESS && typeof global.CC_PROGRESS.state === "function"
      ? global.CC_PROGRESS.state().days
      : null;
    el.root.innerHTML =
      '<div class="cc-card p-5">' +
      '<h2 class="text-xl font-bold mb-2">Set complete</h2>' +
      "<p class=\"mb-3\">You answered <strong>" +
      state.correctCount +
      " of " +
      state.answeredCount +
      "</strong> correctly (" +
      pct +
      "%).</p>" +
      /* Lesson-complete celebration: the score large, then three hairline-divided stat cells. */
      '<div class="cc-celebrate">' +
      '<p class="cc-title">' +
      state.correctCount +
      " / " +
      state.answeredCount +
      "</p>" +
      '<dl class="cc-stats mt-4">' +
      '<div><dt class="cc-meta">Accuracy</dt><dd>' + pct + "%</dd></div>" +
      '<div><dt class="cc-meta">XP this set</dt><dd>+' + state.xpGained + "</dd></div>" +
      (typeof days === "number"
        ? '<div><dt class="cc-meta">Streak</dt><dd>' + days + (days === 1 ? " day" : " days") + " in a row</dd></div>"
        : "") +
      "</dl>" +
      "</div>" +
      '<div class="flex flex-wrap gap-2">' +
      '<a class="cc-btn" href="' +
      escapeHTML(global.location.pathname + global.location.search) +
      '">Practise this set again</a>' +
      '<a class="cc-btn cc-btn--ghost" href="quiz.html?mode=missed">Review mistakes</a>' +
      '<a class="cc-btn cc-btn--ghost" href="index.html">Back to the domain list</a>' +
      "</div>" +
      "</div>";
    announce("Set complete. " + state.correctCount + " of " + state.answeredCount + " correct.");
  }

  function onKeyDown(event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    var tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    var item = currentItem();
    if (!item) return;

    if (event.key >= "1" && event.key <= "5") {
      var option = item.options[Number(event.key) - 1];
      if (option) {
        event.preventDefault();
        select(option.key);
        var button = el.root.querySelector('.cc-option[data-key="' + option.key + '"]');
        if (button && !button.disabled) button.focus();
      }
      return;
    }

    if (event.key === "Enter") {
      /* Let Enter activate a focused link or the Next button natively; otherwise drive the flow. */
      if (event.target && event.target.tagName === "A") return;
      if (state.submitted) {
        if (event.target === el.next) return;
        event.preventDefault();
        advance();
      } else if (state.selected) {
        event.preventDefault();
        submit();
      }
    }
  }

  function start() {
    el.root = document.getElementById("cc-quiz");
    el.live = document.getElementById("cc-live");
    el.title = document.getElementById("cc-quiz-title");
    if (!el.root) return;

    var built = buildQueue();
    if (el.title) el.title.textContent = built.label;
    document.title = built.label + " \u00b7 CC Revision";

    if (built.items.length === 0) {
      renderEmpty(built.label);
      return;
    }

    state.queue = built.items;
    state.index = 0;
    renderItem();
    document.addEventListener("keydown", onKeyDown);
  }

  global.CC_QUIZ = { start: start };
})(window);
