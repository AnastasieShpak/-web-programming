// Контрольна робота з Веб-програмування (JavaScript)
// Шпак Анастасія Ігорівна, ІСТ-31
// Варіант: 15 mod 2 + 1 = 2

// Допоміжна функція: виводить у консоль і дублює на сторінку
function show(...args) {
  console.log(...args);
  const out = document.getElementById("output");
  if (out) {
    out.textContent += args
      .map(a => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a)))
      .join(" ") + "\n";
  }
}

// ===== Завдання 4. Площа трикутника =====
// Значення за замовчуванням (варіант 2): основа – 7, висота – 3
function TriangleArea(base = 7, height = 3) {
  const area = (base * height) / 2;
  console.log(`Площа трикутника (основа ${base}, висота ${height}): ${area}`);
  return area;
}

show("===== Завдання 4 =====");
show("Виклик з даними (3, 6):", TriangleArea(3, 6));
show("Виклик з параметрами за замовчуванням:", TriangleArea());

// ===== Завдання 5. Конструктор Boat (без синтаксису класів ES6) =====
function Boat(color, maxSpeed, maxTonnage, brand, countryOfRegistration) {
  this.color = color;
  this.maxSpeed = maxSpeed;
  this["max tonnage"] = maxTonnage;
  this.brand = brand;
  this["country of registration"] = countryOfRegistration;
}

// «Статичний» метод через prototype: призначає човну капітана
Boat.prototype.AssignCaptain = function (name, yearsOfExperience, hasFamily) {
  this.captain = {
    name: name,
    "years of experience": yearsOfExperience,
    hasFamily: hasFamily
  };
};

show("\n===== Завдання 5 =====");
const myBoat = new Boat("white", 45.5, 1200, "Yamaha", "Ukraine");
myBoat.AssignCaptain("John Smith", 12, true);
show(myBoat);

// ===== Завдання 6. Класи ES6 =====
class SimpleCircle {
  constructor(majorRadius) {
    this.majorRadius = majorRadius; // спрацьовує сеттер
  }

  // Сеттер для majorRadius
  set majorRadius(value) {
    if (!Number.isInteger(value)) {
      throw new Error("majorRadius має бути цілим числом");
    }
    this._majorRadius = value;
  }

  get majorRadius() {
    return this._majorRadius;
  }
}

// Успадкований клас
class SimpleEllipse extends SimpleCircle {
  constructor(majorRadius, minorRadius) {
    super(majorRadius);
    this.minorRadius = minorRadius;
  }

  // Статичний метод обчислення площі: S = πab
  static area(ellipse) {
    return Math.PI * ellipse.majorRadius * ellipse.minorRadius;
  }
}

show("\n===== Завдання 6 =====");
const circle = new SimpleCircle(5);
show("Об'єкт SimpleCircle:", circle);

const ellipse = new SimpleEllipse(8, 4);
show("Об'єкт SimpleEllipse:", ellipse);
show("Площа еліпса:", SimpleEllipse.area(ellipse));

// ===== Завдання 7. Функція SubGenerator (замикання) =====
function SubGenerator(a) {
  return function (x) {
    return x - a;
  };
}

show("\n===== Завдання 7 =====");
const sub5 = SubGenerator(5);
const sub2_5 = SubGenerator(2.5);
show("sub5(20) =", sub5(20));     // 15
show("sub5(3) =", sub5(3));       // -2
show("sub2_5(10) =", sub2_5(10)); // 7.5
show("sub2_5(1.5) =", sub2_5(1.5)); // -1
