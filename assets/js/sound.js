/*
 * assets/js/sound.js — WebAudio feedback cues and the header mute toggle.
 *
 * Every cue is generated in the browser with an oscillator and a gain envelope: there are no audio
 * asset files and no network calls, which keeps the site working from file:// and on a plain static
 * host. Sound is ON by default and the preference is persisted in cc.v1.prefs via storage.js, so a
 * mute survives a reload.
 *
 * Page contract: chrome.js renders an empty <div id="cc-sound-mount"> in the header; this file
 * fills it. Load order on every page: storage.js -> chrome.js -> sound.js, then call renderChrome()
 * before CC_SOUND.mount() (index.html and the other pages do this in their inline script).
 *
 * quiz.js and mock.js call CC_SOUND.play("correct" | "incorrect" | "streak") if this object exists,
 * so nothing breaks on a page that does not load it.
 */
var CC_SOUND = (function (global) {
  "use strict";

  /* note frequencies in Hz; a cue is a short sequence of (frequency, start, duration) steps */
  var CUES = {
    correct: { type: "sine", gain: 0.09, steps: [[659.25, 0, 0.09], [987.77, 0.08, 0.16]] },
    incorrect: { type: "triangle", gain: 0.07, steps: [[311.13, 0, 0.1], [233.08, 0.09, 0.2]] },
    streak: {
      type: "sine",
      gain: 0.08,
      steps: [[523.25, 0, 0.08], [659.25, 0.07, 0.08], [783.99, 0.14, 0.08], [1046.5, 0.21, 0.24]]
    }
  };

  var ctx = null;

  function prefs() {
    return global.CC_STORE ? global.CC_STORE.get("prefs") : { sound: true };
  }

  /** Is sound currently enabled? Default ON; honoured from cc.v1.prefs on every call. */
  function enabled() {
    return prefs().sound !== false;
  }

  function context() {
    if (ctx) return ctx;
    var Ctor = global.AudioContext || global.webkitAudioContext;
    if (!Ctor) return null;
    try {
      ctx = new Ctor();
    } catch (err) {
      ctx = null;
    }
    return ctx;
  }

  /**
   * Play one cue by name. Silent when muted, when WebAudio is unavailable, or when the name is
   * unknown. Never throws: a failed cue must not interrupt a study session.
   */
  function play(name) {
    var cue = CUES[name];
    if (!cue || !enabled()) return false;

    var audio = context();
    if (!audio) return false;

    try {
      /* Browsers suspend the context until a user gesture; a quiz answer is one. */
      if (audio.state === "suspended" && typeof audio.resume === "function") audio.resume();

      var now = audio.currentTime;
      cue.steps.forEach(function (step) {
        var frequency = step[0];
        var start = now + step[1];
        var duration = step[2];

        var osc = audio.createOscillator();
        var gain = audio.createGain();
        osc.type = cue.type;
        osc.frequency.setValueAtTime(frequency, start);

        /* Short attack and exponential release: no clicks, no lingering tone. */
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(cue.gain, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      });
      return true;
    } catch (err) {
      return false;
    }
  }

  /** Write the preference and refresh the toggle. Returns the new state. */
  function setEnabled(on) {
    if (global.CC_STORE) {
      global.CC_STORE.update("prefs", function (current) {
        current.sound = !!on;
        return current;
      });
    }
    renderToggle();
    return !!on;
  }

  function toggle() {
    var next = !enabled();
    setEnabled(next);
    if (next) play("correct"); /* confirm audibly that sound is back on */
    return next;
  }

  function icon(n) {
    return (global.CC_ICONS && global.CC_ICONS[n]) || "";
  }

  function renderToggle() {
    var mount = document.getElementById("cc-sound-mount");
    if (!mount) return;
    var on = enabled();

    mount.innerHTML =
      '<button type="button" class="cc-btn cc-btn--ghost text-sm cc-icon-btn" id="cc-sound-toggle"' +
      ' aria-pressed="' + String(on) + '">' +
      icon(on ? "soundOn" : "soundOff") +
      "Sound " + (on ? "on" : "off") +
      "</button>";

    var button = document.getElementById("cc-sound-toggle");
    if (button) {
      button.addEventListener("click", function () {
        toggle();
        var again = document.getElementById("cc-sound-toggle");
        if (again) again.focus();
      });
    }
  }

  /** Render the header toggle. Call after renderChrome(). */
  function mount() {
    renderToggle();
  }

  return {
    play: play,
    enabled: enabled,
    setEnabled: setEnabled,
    toggle: toggle,
    mount: mount,
    CUES: CUES
  };
})(typeof window !== "undefined" ? window : globalThis);

if (typeof window !== "undefined") {
  window.CC_SOUND = CC_SOUND;
}
