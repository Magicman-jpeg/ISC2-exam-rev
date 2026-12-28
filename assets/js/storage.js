/*
 * assets/js/storage.js — the only place that touches localStorage.
 *
 * Keys are namespaced and carry the schema version: cc.v1.prefs, cc.v1.progress, cc.v1.missed,
 * cc.v1.streak, cc.v1.selfcheck. Absent, unreadable or corrupt values resolve to the default for that key, so a
 * half-written store never breaks a study session. localStorage itself can throw (private mode,
 * file:// in some browsers), so every access is guarded.
 *
 * prefs: { sound, reducedEffects, theme } — theme ("light" | "dark" | "system", default "system")
 * is an optional field added after v1 shipped. A prefs object written without it reads back with
 * every stored field unchanged and theme falling back to "system"; no key was added or renamed.
 */
var CC_STORE = (function (global) {
  "use strict";

  var VERSION = "v1";
  var PREFIX = "cc." + VERSION + ".";

  var DEFAULTS = {
    prefs: { sound: true, reducedEffects: false, theme: "system" },
    /* progress: { items: { "D1-001": { seen, correct, wrong, lastCorrect } },
     *             domains: { "1": { answered, correct } } } */
    progress: { items: {}, domains: {} },
    /* missed: { "D1-001": { streak: 0, addedAt: <ms> } } — an item retires at streak 2. */
    missed: {},
    streak: { days: 0, lastStudyDate: null, xp: 0 },
    /* selfcheck: { "<objectiveId>::<bullet index>": "yes" | "shaky" } — the one-sentence-per-bullet
     * self-rating. A bullet with no entry is simply unrated. */
    selfcheck: {}
  };

  function defaultFor(key) {
    return JSON.parse(JSON.stringify(DEFAULTS[key] !== undefined ? DEFAULTS[key] : {}));
  }

  function backend() {
    try {
      var ls = global.localStorage;
      if (!ls) return null;
      var probe = PREFIX + "probe";
      ls.setItem(probe, "1");
      ls.removeItem(probe);
      return ls;
    } catch (err) {
      return null;
    }
  }

  var store = backend();
  var memory = {}; /* fallback so the site still works when localStorage is unavailable */

  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  /** Read a namespaced key, falling back to its default on absence or corruption. */
  function get(key) {
    var fallback = defaultFor(key);
    var raw;
    try {
      raw = store ? store.getItem(PREFIX + key) : memory[key];
    } catch (err) {
      raw = null;
    }
    if (raw === null || raw === undefined) return fallback;

    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
    if (!isPlainObject(parsed)) return fallback;

    /* Shallow-merge over the default so a store written by an older build keeps working. */
    Object.keys(parsed).forEach(function (k) {
      fallback[k] = parsed[k];
    });
    return fallback;
  }

  /** Write a namespaced key. Returns the value that was written. */
  function set(key, value) {
    var serialised;
    try {
      serialised = JSON.stringify(value);
    } catch (err) {
      return value;
    }
    try {
      if (store) {
        store.setItem(PREFIX + key, serialised);
      } else {
        memory[key] = serialised;
      }
    } catch (err) {
      memory[key] = serialised;
    }
    return value;
  }

  /** Read, hand to mutator, write back whatever the mutator returns (or the mutated object). */
  function update(key, mutator) {
    var current = get(key);
    var next = mutator(current);
    return set(key, next === undefined ? current : next);
  }

  /** Remove one namespaced key, restoring its default on the next read. */
  function clear(key) {
    try {
      if (store) store.removeItem(PREFIX + key);
    } catch (err) {
      /* ignore */
    }
    delete memory[key];
  }

  /* --- Higher-level helpers used by the quiz ------------------------------ */

  /**
   * Record one answer: updates per-item and per-domain progress, and maintains the missed set.
   * An item enters the missed set when answered wrongly and leaves it after two consecutive
   * correct answers (plan A2).
   */
  function recordAnswer(item, isCorrect) {
    var id = item.id;
    var domainKey = String(item.domain);

    update("progress", function (progress) {
      if (!isPlainObject(progress.items)) progress.items = {};
      if (!isPlainObject(progress.domains)) progress.domains = {};

      var entry = progress.items[id] || { seen: 0, correct: 0, wrong: 0, lastCorrect: false };
      entry.seen += 1;
      if (isCorrect) {
        entry.correct += 1;
      } else {
        entry.wrong += 1;
      }
      entry.lastCorrect = !!isCorrect;
      progress.items[id] = entry;

      var dom = progress.domains[domainKey] || { answered: 0, correct: 0 };
      dom.answered += 1;
      if (isCorrect) dom.correct += 1;
      progress.domains[domainKey] = dom;

      return progress;
    });

    update("missed", function (missed) {
      if (!isCorrect) {
        missed[id] = { streak: 0, addedAt: Date.now() };
        return missed;
      }
      if (missed[id]) {
        var streak = (missed[id].streak || 0) + 1;
        if (streak >= 2) {
          delete missed[id];
        } else {
          missed[id] = { streak: streak, addedAt: missed[id].addedAt || Date.now() };
        }
      }
      return missed;
    });
  }

  /** Ids currently in the missed-question review queue. */
  function missedIds() {
    return Object.keys(get("missed"));
  }

  return {
    VERSION: VERSION,
    PREFIX: PREFIX,
    DEFAULTS: DEFAULTS,
    get: get,
    set: set,
    update: update,
    clear: clear,
    recordAnswer: recordAnswer,
    missedIds: missedIds
  };
})(typeof window !== "undefined" ? window : globalThis);
