// Бібліотека byeSpeaker, оформлена як IIFE:
// змінна speakWord лишається локальною і не конфліктує зі speakWord з SpeakHello.js
(function (window) {
  var byeSpeaker = {};
  var speakWord = "Good Bye";

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  window.byeSpeaker = byeSpeaker;
})(window);
