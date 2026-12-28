/*
 * assets/js/icons.js — the site's inline SVG icons, authored for this site (no icon library).
 *
 * Every icon is decorative: aria-hidden, not focusable, drawn in currentColor with a 1.5 stroke,
 * so it takes the colour of the text beside it and always sits next to a text label. Consumers
 * read it through a guarded helper, so a page (or a test stub) without this file still renders:
 *   function icon(n) { return (global.CC_ICONS && global.CC_ICONS[n]) || ""; }
 */
var CC_ICONS = (function () {
  "use strict";

  function svg(size, body, filled) {
    return (
      '<svg class="cc-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24"' +
      ' fill="' + (filled ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.5"' +
      ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body +
      "</svg>"
    );
  }

  var HEART = '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>';
  var SPEAKER = '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/>';

  return {
    check: svg(16, '<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cross: svg(16, '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    heart: svg(16, HEART, true),
    heartOutline: svg(16, HEART),
    flame: svg(16, '<path d="M12 21c-3.6 0-6.5-2.6-6.5-6.3 0-3.4 2.3-5.3 3.5-8.2.6 1.9 1.6 3 2.7 3.4C12.1 7 13.2 4.7 15.3 3c-.4 3.1 3.2 5.6 3.2 11.4 0 3.7-2.9 6.6-6.5 6.6z"/>'),
    bolt: svg(16, '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z"/>'),
    menu: svg(20, '<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: svg(20, '<path d="M6 6l12 12M18 6L6 18"/>'),
    soundOn: svg(16, SPEAKER + '<path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>'),
    soundOff: svg(16, SPEAKER + '<path d="M16 10l4 4M20 10l-4 4"/>'),
    sparkle: svg(16, '<path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9z"/>'),
    circle: svg(16, '<circle cx="12" cy="12" r="7.5"/>')
  };
})();

if (typeof window !== "undefined") {
  window.CC_ICONS = CC_ICONS;
}
