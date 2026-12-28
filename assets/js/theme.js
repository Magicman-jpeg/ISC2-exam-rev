/*
 * assets/js/theme.js — light / dark / system theme choice.
 *
 * Loaded synchronously in <head>, right after storage.js, so data-theme is on <html> before the
 * first paint and a dark-theme visitor never sees a white flash. "light" and "dark" set
 * <html data-theme="…">; "system" removes the attribute and app.css follows prefers-color-scheme.
 * The choice is the optional prefs.theme field of the existing cc.v1.prefs key, written only
 * through CC_STORE.
 */
var CC_THEME = (function (global) {
  "use strict";

  function valid(choice) {
    return choice === "light" || choice === "dark";
  }

  /** The stored choice: "light", "dark" or "system" (anything else reads as "system"). */
  function get() {
    var store = global.CC_STORE;
    var theme = store ? store.get("prefs").theme : null;
    return valid(theme) ? theme : "system";
  }

  /** Put the choice on <html>: an explicit theme sets data-theme, "system" removes it. */
  function apply(choice) {
    if (typeof document === "undefined" || !document.documentElement) return;
    var theme = choice === undefined ? get() : choice;
    var root = document.documentElement;
    if (valid(theme)) {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  /** Save and apply a choice. Only prefs.theme changes; sound and reducedEffects are kept. */
  function set(choice) {
    var theme = valid(choice) ? choice : "system";
    if (global.CC_STORE) {
      global.CC_STORE.update("prefs", function (p) {
        p.theme = theme;
        return p;
      });
    }
    apply(theme);
    return theme;
  }

  /* Mirror prefs.reducedEffects onto <html> before first paint, so the Effects-off CSS cancels the
   * entrance stagger from the start instead of after the deferred scripts run (chrome.js keeps the
   * class in step when the toggle changes). */
  function applyEffects() {
    if (typeof document === "undefined" || !document.documentElement) return;
    var root = document.documentElement;
    if (!root.classList) return;
    var store = global.CC_STORE;
    root.classList.toggle("cc-reduced-effects", !!(store && store.get("prefs").reducedEffects));
  }

  apply();
  applyEffects();

  return { get: get, set: set, apply: apply };
})(typeof window !== "undefined" ? window : globalThis);
