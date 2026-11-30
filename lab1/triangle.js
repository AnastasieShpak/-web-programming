// Лабораторна робота №1 — розв'язування прямокутного трикутника
// Виконала: Шпак А. І., група ІСТ-31

console.log(
`Інструкція з використання функції triangle
------------------------------------------
Виклик: triangle(значення1, "тип1", значення2, "тип2")

Можливі «типи»:
  "leg"            — катет
  "hypotenuse"     — гіпотенуза
  "adjacent angle" — прилеглий до катета кут
  "opposite angle" — протилежний до катета кут
  "angle"          — один з гострих кутів (коли задана гіпотенуза)

Допустимі пари (у будь-якому порядку):
  leg + leg,  leg + hypotenuse,
  leg + adjacent angle,  leg + opposite angle,
  hypotenuse + angle

Кути вказуються в градусах (0 < кут < 90).
Позначення результату: a, b — катети, c — гіпотенуза,
alpha — кут навпроти катета a, beta — кут навпроти катета b.

Приклади:
  triangle(7, "leg", 18, "hypotenuse");
  triangle(60, "opposite angle", 5, "leg");
  triangle(8, "hypotenuse", 30, "angle");`
);

const toRad = deg => deg * Math.PI / 180;
const toDeg = rad => rad * 180 / Math.PI;

function triangle(value1 = 3, type1 = "leg", value2 = 4, type2 = "leg") {
    const validTypes = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];

    // 1. Перевірка «типів»
    if (!validTypes.includes(type1) || !validTypes.includes(type2)) {
        console.log("Невідомий тип аргументу. Будь ласка, перечитайте інструкцію.");
        return "failed";
    }

    // 2. Перевірка значень
    if (typeof value1 !== "number" || typeof value2 !== "number" ||
        !isFinite(value1) || !isFinite(value2)) {
        return "Values must be numbers";
    }
    if (value1 <= 0 || value2 <= 0) {
        return "Zero or negative input";
    }

    // 3. Впорядковуємо пару, щоб не залежати від порядку аргументів
    const pair = [type1, type2].sort().join(" + ");
    let a, b, c, alpha, beta;

    switch (pair) {
        case "leg + leg":
            a = value1;
            b = value2;
            c = Math.sqrt(a * a + b * b);
            alpha = toDeg(Math.atan(a / b));
            beta = 90 - alpha;
            break;

        case "hypotenuse + leg":
            a = type1 === "leg" ? value1 : value2;
            c = type1 === "hypotenuse" ? value1 : value2;
            if (a >= c) return "Leg must be less than hypotenuse";
            b = Math.sqrt(c * c - a * a);
            alpha = toDeg(Math.asin(a / c));
            beta = 90 - alpha;
            break;

        case "adjacent angle + leg": {
            a = type1 === "leg" ? value1 : value2;
            beta = type1 === "adjacent angle" ? value1 : value2;   // прилеглий до a кут — це beta
            if (beta >= 90) return "Angle must be acute (less than 90 degrees)";
            alpha = 90 - beta;
            b = a * Math.tan(toRad(beta));
            c = a / Math.cos(toRad(beta));
            break;
        }

        case "leg + opposite angle": {
            a = type1 === "leg" ? value1 : value2;
            alpha = type1 === "opposite angle" ? value1 : value2;  // протилежний до a кут — це alpha
            if (alpha >= 90) return "Angle must be acute (less than 90 degrees)";
            beta = 90 - alpha;
            b = a / Math.tan(toRad(alpha));
            c = a / Math.sin(toRad(alpha));
            break;
        }

        case "angle + hypotenuse": {
            c = type1 === "hypotenuse" ? value1 : value2;
            alpha = type1 === "angle" ? value1 : value2;
            if (alpha >= 90) return "Angle must be acute (less than 90 degrees)";
            beta = 90 - alpha;
            a = c * Math.sin(toRad(alpha));
            b = c * Math.cos(toRad(alpha));
            break;
        }

        default:
            console.log("Несумісна пара типів. Будь ласка, перечитайте інструкцію.");
            return "failed";
    }

    console.log("a = " + a);
    console.log("b = " + b);
    console.log("c = " + c);
    console.log("alpha = " + alpha);
    console.log("beta = " + beta);
    return "success";
}
