// Лабораторна робота №4 — бібліотека сортування числових масивів SortLib
// Виконала: Шпак А. І., група ІСТ-31
// Бібліотека оформлена як IIFE з псевдопростором імен (fake namespace):
// назовні виходить лише один об'єкт window.SortLib
(function (window) {
  var SortLib = {};

  // Необов'язковий обробник звіту: сторінка може передати сюди функцію,
  // щоб показувати статистику не лише в консолі, а й на сторінці
  SortLib.onReport = null;

  // ---------- Допоміжні функції ----------

  // Розбирає масив: окремо числа, порожні позиції (holes) та явні undefined
  function prepare(arr) {
    var values = [], holes = 0, undef = 0;
    for (var i = 0; i < arr.length; i++) {
      if (!(i in arr)) {
        holes++;               // позиції взагалі немає (розріджений масив)
      } else if (arr[i] === undefined) {
        undef++;               // позиція є, але значення undefined
      } else {
        values.push(arr[i]);
      }
    }
    return { values: values, holes: holes, undef: undef };
  }

  // Лічильники операцій і функція порівняння з урахуванням напрямку
  function createStats(ascending) {
    var stats = { comparisons: 0, swaps: 0 };
    // true, якщо a має стояти ПІСЛЯ b (тобто пара в неправильному порядку)
    stats.greater = function (a, b) {
      stats.comparisons++;
      return ascending ? a > b : a < b;
    };
    return stats;
  }

  // Спільна обгортка для всіх методів: підготовка, сортування, повідомлення
  function run(name, arr, ascending, sortFn) {
    if (ascending === undefined) ascending = true;
    var p = prepare(arr);
    var stats = createStats(ascending);

    sortFn(p.values, stats);

    // undefined-елементи не порівнюємо, а переносимо в кінець масиву
    var missing = p.holes + p.undef;
    var result = p.values.slice();
    for (var k = 0; k < missing; k++) result.push(undefined);

    var info = {
      method: name,
      direction: ascending ? "за зростанням" : "за спаданням",
      length: arr.length,
      numbers: p.values.length,
      comparisons: stats.comparisons,
      swaps: stats.swaps,
      holes: p.holes,
      undef: p.undef,
      result: result
    };

    console.log("[" + name + ", " + info.direction + "] порівнянь: " + info.comparisons +
      ", обмінів / переміщень: " + info.swaps);
    if (missing > 0) {
      console.log("  Увага: масив розріджений. Знайдено порожніх позицій: " + p.holes +
        ", явних undefined: " + p.undef + ". Ці " + missing +
        " елементів не брали участі в порівняннях і перенесені в кінець масиву.");
    }
    if (typeof SortLib.onReport === "function") SortLib.onReport(info);
    return result;
  }

  function swap(a, i, j, stats) {
    var t = a[i]; a[i] = a[j]; a[j] = t;
    stats.swaps++;
  }

  // ---------- 1. Сортування обміном (бульбашкове) ----------
  SortLib.bubbleSort = function (arr, ascending) {
    return run("Сортування обміном", arr, ascending, function (a, s) {
      for (var i = 0; i < a.length - 1; i++) {
        var swapped = false;
        for (var j = 0; j < a.length - 1 - i; j++) {
          if (s.greater(a[j], a[j + 1])) {
            swap(a, j, j + 1, s);
            swapped = true;
          }
        }
        if (!swapped) break;   // масив уже впорядкований
      }
    });
  };

  // ---------- 2. Сортування вибором мінімального елемента ----------
  SortLib.selectionSort = function (arr, ascending) {
    return run("Сортування мінімальних елементів", arr, ascending, function (a, s) {
      for (var i = 0; i < a.length - 1; i++) {
        var best = i;
        for (var j = i + 1; j < a.length; j++) {
          if (s.greater(a[best], a[j])) best = j;
        }
        if (best !== i) swap(a, i, best, s);
      }
    });
  };

  // ---------- 3. Сортування вставками ----------
  SortLib.insertionSort = function (arr, ascending) {
    return run("Сортування вставками", arr, ascending, function (a, s) {
      for (var i = 1; i < a.length; i++) {
        var current = a[i];
        var j = i - 1;
        while (j >= 0 && s.greater(a[j], current)) {
          a[j + 1] = a[j];       // зсув елемента вправо
          s.swaps++;
          j--;
        }
        if (j + 1 !== i) {
          a[j + 1] = current;    // вставка на своє місце
          s.swaps++;
        }
      }
    });
  };

  // ---------- 4. Сортування Шелла ----------
  SortLib.shellSort = function (arr, ascending) {
    return run("Сортування Шелла", arr, ascending, function (a, s) {
      for (var gap = Math.floor(a.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (var i = gap; i < a.length; i++) {
          var current = a[i];
          var j = i;
          while (j >= gap && s.greater(a[j - gap], current)) {
            a[j] = a[j - gap];
            s.swaps++;
            j -= gap;
          }
          if (j !== i) {
            a[j] = current;
            s.swaps++;
          }
        }
      }
    });
  };

  // ---------- 5. Сортування Хоара (швидке) ----------
  SortLib.quickSort = function (arr, ascending) {
    return run("Сортування Хоара (швидке)", arr, ascending, function (a, s) {
      function partition(lo, hi) {
        var pivot = a[Math.floor((lo + hi) / 2)];
        var i = lo - 1, j = hi + 1;
        while (true) {
          do { i++; } while (s.greater(pivot, a[i]));   // a[i] має стояти раніше за опорний
          do { j--; } while (s.greater(a[j], pivot));   // a[j] має стояти пізніше за опорний
          if (i >= j) return j;
          swap(a, i, j, s);
        }
      }
      function quick(lo, hi) {
        if (lo < hi) {
          var p = partition(lo, hi);
          quick(lo, p);
          quick(p + 1, hi);
        }
      }
      quick(0, a.length - 1);
    });
  };

  window.SortLib = SortLib;
})(window);
