/*
 * assets/js/bank.js — the question bank registry.
 *
 * Each data/questions/dN.js file calls CC_BANK.register("dN", [ ...items... ]) from a plain
 * <script> tag, so the site needs no server and no build step. tools/validate-bank.mjs loads the
 * same files in Node behind a shim exposing only register(), which is why register() must not
 * depend on anything browser-specific.
 */
var CC_BANK = (function (global) {
  "use strict";

  var domains = {}; /* "d1" -> [item, ...] */

  /** Register a domain's items. Calling twice for the same key replaces the earlier set. */
  function register(domainKey, items) {
    domains[domainKey] = Array.isArray(items) ? items.slice() : [];
    return domains[domainKey].length;
  }

  /** Every registered item, in domain order. */
  function all() {
    return Object.keys(domains)
      .sort()
      .reduce(function (acc, key) {
        return acc.concat(domains[key]);
      }, []);
  }

  /** Items for one domain, by number (1-5) or key ("d1"). */
  function byDomain(n) {
    var key = typeof n === "number" ? "d" + n : String(n);
    return (domains[key] || []).slice();
  }

  /** Items whose objectiveRef matches, e.g. byObjective("4.3"). */
  function byObjective(ref) {
    return all().filter(function (item) {
      return item.objectiveRef === ref;
    });
  }

  /** Items carrying a tag, e.g. byTag("managers-answer") — used by the BEST/MOST/FIRST drill. */
  function byTag(tag) {
    return all().filter(function (item) {
      return (item.tags || []).indexOf(tag) !== -1;
    });
  }

  /** Items by id, e.g. byIds(["D1-001"]) — used by the missed-question queue. */
  function byIds(ids) {
    var wanted = {};
    (ids || []).forEach(function (id) {
      wanted[id] = true;
    });
    return all().filter(function (item) {
      return wanted[item.id] === true;
    });
  }

  function shuffle(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function normaliseWeights(weights) {
    /* Accepts { "1": 24, ... } or { d1: 24, ... }; returns [{ key, weight }] over 1-5. */
    var out = [];
    for (var n = 1; n <= 5; n += 1) {
      var w = weights[n];
      if (w === undefined) w = weights[String(n)];
      if (w === undefined) w = weights["d" + n];
      if (typeof w === "number" && w > 0) out.push({ key: "d" + n, weight: w });
    }
    return out;
  }

  function targetsFor(buckets, total, size) {
    /* Largest-remainder apportionment so the counts sum to exactly `size`. */
    var exact = buckets.map(function (b) {
      return (size * b.weight) / total;
    });
    var counts = exact.map(Math.floor);
    var assigned = counts.reduce(function (a, b) {
      return a + b;
    }, 0);
    var order = exact
      .map(function (value, index) {
        return { index: index, remainder: value - Math.floor(value) };
      })
      .sort(function (a, b) {
        return b.remainder - a.remainder;
      });
    for (var i = 0; assigned < size && order.length > 0; i += 1) {
      counts[order[i % order.length].index] += 1;
      assigned += 1;
    }
    return counts;
  }

  function fits(buckets, counts) {
    return buckets.every(function (bucket, index) {
      return byDomain(bucket.key).length >= counts[index];
    });
  }

  /**
   * Draw up to `n` items at the given per-domain weights, without repeats within the draw.
   * If the bank cannot supply `n` at those weights, it falls back to the largest draw that can
   * be supplied while keeping the proportions, so a half-authored bank still yields a mock.
   */
  function sample(weights, n) {
    var buckets = normaliseWeights(weights || {});
    if (buckets.length === 0 || !(n > 0)) return [];

    var total = buckets.reduce(function (acc, b) {
      return acc + b.weight;
    }, 0);

    var size = Math.min(n, all().length);
    var counts = targetsFor(buckets, total, size);
    while (size > 0 && !fits(buckets, counts)) {
      size -= 1;
      counts = targetsFor(buckets, total, size);
    }
    if (size === 0) return [];

    var drawn = [];
    buckets.forEach(function (bucket, index) {
      drawn = drawn.concat(shuffle(byDomain(bucket.key)).slice(0, counts[index]));
    });
    return shuffle(drawn);
  }

  /** Per-domain and total counts, for the home screen and the validator's summary. */
  function counts() {
    var out = { total: 0, byDomain: {} };
    for (var n = 1; n <= 5; n += 1) {
      var len = byDomain(n).length;
      out.byDomain[n] = len;
      out.total += len;
    }
    return out;
  }

  return {
    register: register,
    all: all,
    byDomain: byDomain,
    byObjective: byObjective,
    byTag: byTag,
    byIds: byIds,
    sample: sample,
    shuffle: shuffle,
    counts: counts
  };
})(typeof window !== "undefined" ? window : globalThis);
