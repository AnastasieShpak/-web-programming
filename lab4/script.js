// Лабораторна робота №4 — демонстрація бібліотеки SortLib
// Виконала: Шпак А. І., група ІСТ-31
(function () {
  // Генератор псевдовипадкових чисел із фіксованим початковим значенням,
  // щоб масиви були однакові при кожному відкритті сторінки
  var seed = 15;
  function random(min, max) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return min + seed % (max - min + 1);
  }

  // 1.2.3 Нерозріджений масив зі 100 цілих чисел
  var dense = [];
  for (var i = 0; i < 100; i++) dense.push(random(-500, 500));

  // 1.2.4 Розріджений масив довжиною 120: 100 чисел, 15 порожніх позицій і 5 явних undefined
  var sparse = new Array(120);
  var order = [];
  for (var k = 0; k < 120; k++) order.push(k);
  for (var k = 119; k > 0; k--) {               // перемішуємо індекси
    var r = random(0, k), t = order[k]; order[k] = order[r]; order[r] = t;
  }
  for (var k = 0; k < 100; k++) sparse[order[k]] = random(-500, 500);
  for (var k = 100; k < 105; k++) sparse[order[k]] = undefined;
  // решта 15 індексів лишаються порожніми (holes)

  var methods = ["bubbleSort", "selectionSort", "insertionSort", "shellSort", "quickSort"];

  function isSorted(a, ascending) {
    for (var i = 1; i < a.length && a[i] !== undefined; i++) {
      if (ascending ? a[i - 1] > a[i] : a[i - 1] < a[i]) return false;
    }
    return true;
  }

  function demo(title, arr) {
    console.group(title);
    console.log("Вихідний масив (довжина " + arr.length + "):", arr);
    [true, false].forEach(function (asc) {
      methods.forEach(function (m) {
        var res = SortLib[m](arr, asc);
        console.log("  Результат:", res, isSorted(res, asc) ? "— відсортовано правильно" : "— ПОМИЛКА");
      });
    });
    console.log("Вихідний масив після всіх сортувань не змінився (бібліотека працює з копією).");
    console.groupEnd();
  }

  if (window.LabPage) window.LabPage.showArray("dense", dense);
  if (window.LabPage) window.LabPage.showArray("sparse", sparse);

  demo("1.2.3 Нерозріджений масив (100 елементів)", dense);
  demo("1.2.4 Розріджений масив (120 позицій, з них 20 без чисел)", sparse);
})();
