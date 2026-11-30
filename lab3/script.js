// Лабораторна робота №3 — головний сценарій
// Виконала: Шпак А. І., група ІСТ-31
// Увесь код у IIFE, тому масив names і допоміжні змінні не виходять у глобальну область видимості
(function () {
  var names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

  // ---------- 1.2.2 Основне завдання: перша літера імені ----------
  console.group("1.2.2 Вибір за першою літерою імені");
  console.log("Якщо ім'я починається з j або J — Good Bye, інакше — Hello.");

  for (var i = 0; i < names.length; i++) {
    var firstLetter = names[i].charAt(0).toLowerCase();

    if (firstLetter === "j") {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }
  console.groupEnd();

  // ---------- 1.2.3 Додатковий спосіб: сума ASCII-кодів літер ----------
  var threshold = 400;

  function asciiSum(name) {
    var sum = 0;
    for (var k = 0; k < name.length; k++) {
      sum += name.charCodeAt(k);
    }
    return sum;
  }

  console.group("1.2.3 Вибір за сумою ASCII-кодів літер");
  console.log("Анотація: для кожного імені рахуємо суму ASCII-кодів усіх його літер (метод charCodeAt). " +
    "Якщо сума більша за поріг " + threshold + " — Hello, інакше — Good Bye. " +
    "Довгі імена мають більшу суму, тому їх вітаємо, а коротким кажемо «до побачення».");

  for (var j = 0; j < names.length; j++) {
    var sum = asciiSum(names[j]);
    var note = " (сума " + sum + (sum > threshold ? " > " : " ≤ ") + threshold + ")";

    if (sum > threshold) {
      helloSpeaker.speak(names[j] + note);
    } else {
      byeSpeaker.speak(names[j] + note);
    }
  }
  console.groupEnd();
})();
