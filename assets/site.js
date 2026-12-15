/* Highlight reel loop: no autoplay for reduced-motion users; they get controls instead. */
(function () {
  "use strict";
  var loop = document.getElementById("reelLoop");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (loop && reduced) {
    loop.removeAttribute("autoplay");
    loop.pause();
    loop.setAttribute("controls", "");
  }
})();
