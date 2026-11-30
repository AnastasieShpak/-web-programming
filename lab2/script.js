// Лабораторна робота №2 — Об'єктно-орієнтоване програмування у JavaScript
// Виконала: Шпак А. І., група ІСТ-31

// ===================== Частина 1: без синтаксису класів ES6 =====================

// 1.2.3 Об'єкт car1, створений через new Object()
console.group("1.2.3 Об'єкт car1 (new Object())");
const car1 = new Object();
car1.color = "red";
car1.maxSpeed = 220;
car1.driver = new Object();
car1.driver.name = "Anastasiia Shpak";
car1.driver.category = "C";
car1.driver["personal limitations"] = "No driving at night";
car1.tuning = true;
car1["number of accidents"] = 0;
console.log(car1);
console.groupEnd();

// 1.2.4 Об'єкт car2, створений літералом об'єкта
console.group("1.2.4 Об'єкт car2 (літерал об'єкта)");
const car2 = {
    color: "black",
    maxSpeed: 180,
    driver: {
        name: "Anastasiia Shpak",
        category: "B",
        "personal limitations": null
    },
    tuning: false,
    "number of accidents": 2
};
console.log(car2);
console.groupEnd();

// 1.2.5 Метод drive для car1
console.group("1.2.5 Метод car1.drive()");
car1.drive = function () {
    console.log("I am not driving at night");
};
car1.drive();
console.groupEnd();

// 1.2.6 Метод drive для car2
console.group("1.2.6 Метод car2.drive()");
car2.drive = function () {
    console.log("I can drive anytime");
};
car2.drive();
console.groupEnd();

// 1.2.7, 1.2.9 Функція-конструктор «класу» Truck з методом trip
function Truck(color, weight, avgSpeed, brand, model) {
    this.color = color;
    this.weight = weight;
    this.avgSpeed = avgSpeed;
    this.brand = brand;
    this.model = model;

    this.trip = function () {
        if (!this.driver) {
            console.log("No driver assigned");
            return;
        }
        let message = "Driver " + this.driver.name;
        message += this.driver.nightDriving ? " drives at night" : " does not drive at night";
        message += " and has " + this.driver.experience + " years of experience";
        console.log(message);
    };
}

// 1.2.8 Метод AssignDriver через prototype
Truck.prototype.AssignDriver = function (name, nightDriving, experience) {
    this.driver = {
        name: name,
        nightDriving: nightDriving,
        experience: experience
    };
};

// 1.2.10 Два об'єкти Truck
console.group("1.2.10 Об'єкти Truck і метод trip()");
const truck1 = new Truck("white", 7500, 82.5, "Volvo", "FH16");
const truck2 = new Truck("blue", 6200, 76.3, "MAN", "TGX");

console.log("truck1 до призначення водія:");
truck1.trip();

truck1.AssignDriver("Anastasiia Shpak", true, 5);
truck2.AssignDriver("Ivan Petrenko", false, 12);

console.log("Після призначення водіїв:");
truck1.trip();
truck2.trip();
console.groupEnd();

// ===================== Частина 2: класи ES6 =====================

// 1.2.12–1.2.15 Клас Square
class Square {
    constructor(a) {
        this.a = a;
    }

    static help() {
        console.log("Квадрат — чотирикутник, у якого всі 4 сторони рівні й усі 4 кути прямі (90°). " +
            "Діагоналі рівні, перпендикулярні й діляться точкою перетину навпіл. " +
            "Периметр P = 4a, площа S = a².");
    }

    length() {
        console.log("Сума довжин сторін (периметр): " + 4 * this.a);
    }

    square() {
        console.log("Площа: " + this.a ** 2);
    }

    info() {
        console.log("Квадрат");
        console.log(`Сторони: a = ${this.a}, b = ${this.a}, c = ${this.a}, d = ${this.a}`);
        console.log("Кути: 90°, 90°, 90°, 90°");
        this.length();
        this.square();
    }
}

// 1.2.16, 1.2.17, 1.2.22 Клас Rectangle (з ґеттерами та сеттерами)
class Rectangle extends Square {
    constructor(a, b) {
        super(a);
        this.b = b;
    }

    get a() {
        return this._a;
    }
    set a(value) {
        if (!Number.isInteger(value) || value <= 0) {
            console.log("Довжина має бути додатним цілим числом");
            return;
        }
        this._a = value;
    }

    get b() {
        return this._b;
    }
    set b(value) {
        if (!Number.isInteger(value) || value <= 0) {
            console.log("Ширина має бути додатним цілим числом");
            return;
        }
        this._b = value;
    }

    static help() {
        console.log("Прямокутник — чотирикутник, у якого всі 4 кути прямі (90°), а протилежні сторони попарно рівні. " +
            "Діагоналі рівні й діляться точкою перетину навпіл. " +
            "Периметр P = 2(a + b), площа S = a · b.");
    }

    length() {
        console.log("Сума довжин сторін (периметр): " + 2 * (this.a + this.b));
    }

    square() {
        console.log("Площа: " + this.a * this.b);
    }

    info() {
        console.log("Прямокутник");
        console.log(`Сторони: a = ${this.a}, b = ${this.b}, c = ${this.a}, d = ${this.b}`);
        console.log("Кути: 90°, 90°, 90°, 90°");
        this.length();
        this.square();
    }
}

// 1.2.18, 1.2.19 Клас Rhombus
class Rhombus extends Square {
    constructor(a, alpha, beta) {
        super(a);
        this.alpha = alpha; // тупий кут
        this.beta = beta;   // гострий кут
        if (alpha + beta !== 180) {
            console.log("Увага: сума сусідніх кутів має дорівнювати 180°");
        }
    }

    static help() {
        console.log("Ромб — чотирикутник, у якого всі 4 сторони рівні, а протилежні кути попарно рівні. " +
            "Сума сусідніх кутів 180°. Діагоналі перпендикулярні й є бісектрисами кутів. " +
            "Периметр P = 4a, площа S = a² · sin β.");
    }

    length() {
        console.log("Сума довжин сторін (периметр): " + 4 * this.a);
    }

    square() {
        const s = this.a ** 2 * Math.sin(this.beta * Math.PI / 180);
        console.log("Площа: " + s.toFixed(2));
    }

    info() {
        console.log("Ромб");
        console.log(`Сторони: a = ${this.a}, b = ${this.a}, c = ${this.a}, d = ${this.a}`);
        console.log(`Кути: ${this.alpha}°, ${this.beta}°, ${this.alpha}°, ${this.beta}°`);
        this.length();
        this.square();
    }
}

// 1.2.20, 1.2.21 Клас Parallelogram (успадковано від Rhombus)
class Parallelogram extends Rhombus {
    constructor(a, b, alpha, beta) {
        super(a, alpha, beta);
        this.b = b;
    }

    static help() {
        console.log("Паралелограм — чотирикутник, у якого протилежні сторони попарно паралельні й рівні, " +
            "а протилежні кути попарно рівні. Сума сусідніх кутів 180°. Діагоналі діляться точкою перетину навпіл. " +
            "Периметр P = 2(a + b), площа S = a · b · sin β.");
    }

    length() {
        console.log("Сума довжин сторін (периметр): " + 2 * (this.a + this.b));
    }

    square() {
        const s = this.a * this.b * Math.sin(this.beta * Math.PI / 180);
        console.log("Площа: " + s.toFixed(2));
    }

    info() {
        console.log("Паралелограм");
        console.log(`Сторони: a = ${this.a}, b = ${this.b}, c = ${this.a}, d = ${this.b}`);
        console.log(`Кути: ${this.alpha}°, ${this.beta}°, ${this.alpha}°, ${this.beta}°`);
        this.length();
        this.square();
    }
}

// 1.2.22 Демонстрація ґеттерів і сеттерів класу Rectangle
const rect = new Rectangle(8, 3);
console.group("1.2.22 Ґеттери та сеттери класу Rectangle");
console.log("rect.a = " + rect.a + ", rect.b = " + rect.b);
rect.a = 12;
rect.b = 5;
console.log("Після rect.a = 12; rect.b = 5: a = " + rect.a + ", b = " + rect.b);
rect.b = -4;
console.log("Після rect.b = -4 ширина лишилась: " + rect.b);
console.groupEnd();

// 1.2.23 Виклик статичного методу help для кожного класу
console.group("1.2.23 Статичні методи help()");
Square.help();
Rectangle.help();
Rhombus.help();
Parallelogram.help();
console.groupEnd();

// 1.2.24 Об'єкти класів і метод info
console.group("1.2.24 Об'єкти класів і метод info()");
const sq = new Square(5);
const rhomb = new Rhombus(6, 120, 60);
const par = new Parallelogram(10, 4, 150, 30);
sq.info();
rect.info();
rhomb.info();
par.info();
console.groupEnd();

// ===================== Частина 3: функції =====================

// 1.2.25 Функція Triangular (значення за замовчуванням 3, 4, 5)
function Triangular(a = 3, b = 4, c = 5) {
    return { a, b, c };
}

// 1.2.26 Три об'єкти Triangular
console.group("1.2.26 Об'єкти функції Triangular");
const tri1 = Triangular();
const tri2 = Triangular(6, 8, 10);
const tri3 = Triangular(7, 7, 7);
console.log(tri1);
console.log(tri2);
console.log(tri3);
const { a, b, c } = tri2; // destructuring assignment
console.log(`Сторони tri2 через деструктуризацію: a = ${a}, b = ${b}, c = ${c}`);
console.groupEnd();

// 1.2.27 Функція PiMultiplier (замикання)
function PiMultiplier(number) {
    return function () {
        return Math.PI * number;
    };
}

// 1.2.28 Три функції, створені PiMultiplier
console.group("1.2.28 Функції PiMultiplier");
const piTimesTwo = PiMultiplier(2);
const piTimesTwoThirds = PiMultiplier(2 / 3);
const piDividedByTwo = PiMultiplier(1 / 2);
console.log("π · 2 = " + piTimesTwo());
console.log("π · 2/3 = " + piTimesTwoThirds());
console.log("π / 2 = " + piDividedByTwo());
console.groupEnd();

// 1.2.29 Функція Painter
function Painter(color) {
    return function (obj) {
        if ("type" in obj) {
            console.log(color + " " + obj.type);
        } else {
            console.log("No ‘type’ property occurred!");
        }
    };
}

// 1.2.30 Функції PaintBlue, PaintRed, PaintYellow
const PaintBlue = Painter("blue");
const PaintRed = Painter("red");
const PaintYellow = Painter("yellow");

// 1.2.31 Тестові об'єкти з таблиці 12
const obj1 = { maxSpeed: 280, type: "Sportcar", color: "magenta" };
const obj2 = { type: "Truck", "avg speed": 90, "load capacity": 2400 };
const obj3 = { maxSpeed: 180, color: "purple", isCar: true };

console.group("1.2.31 Функції PaintBlue, PaintRed, PaintYellow");
for (const obj of [obj1, obj2, obj3]) {
    PaintBlue(obj);
    PaintRed(obj);
    PaintYellow(obj);
}
console.groupEnd();
