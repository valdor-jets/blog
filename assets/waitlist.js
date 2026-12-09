/* Elorvo: the waitlist lives on elorvo.com. Any element with data-waitlist
   becomes a button that takes the visitor there. */
(function () {
  var URL = "https://elorvo.com/";
  function mount(box) {
    box.innerHTML = '<a class="wl-btn" href="' + URL + '">Join Elorvo at elorvo.com</a>' +
      '<p class="wl-fine">Early access, launch pricing and empty-leg alerts. Launching Q1 2027.</p>';
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll("[data-waitlist]"), mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
