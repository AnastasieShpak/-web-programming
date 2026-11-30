// Бібліотека helloSpeaker, оформлена як IIFE:
// змінна speakWord лишається локальною і не потрапляє в глобальну область видимості
(function (window) {
  var helloSpeaker = {};
  var speakWord = "Hello";

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // назовні виставляємо лише один об'єкт
  window.helloSpeaker = helloSpeaker;
})(window);
