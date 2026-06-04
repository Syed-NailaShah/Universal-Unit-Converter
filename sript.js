const units = {
  Length: {
    Meters: 1,
    Kilometers: 1000,
    Centimeters: 0.01,
    Millimeters: 0.001,
    Feet: 0.3048,
    Inches: 0.0254,
    Yards: 0.9144,
    Miles: 1609.34
  },
  Weight: {
    Kilograms: 1,
    Grams: 0.001,
    Milligrams: 0.000001,
    Pounds: 0.453592,
    Ounces: 0.0283495
  },

  // ✅ UPDATED (Kelvin removed)
  Temperature: ["Celsius", "Fahrenheit"],

  Storage: {
    Bits: 0.125,
    Bytes: 1,
    Kilobytes: 1024,
    Megabytes: 1024 ** 2,
    Gigabytes: 1024 ** 3,
    Terabytes: 1024 ** 4
  }
};

// elements
const category = document.getElementById("category");
const leftUnit = document.getElementById("leftUnit");
const rightUnit = document.getElementById("rightUnit");
const leftValue = document.getElementById("leftValue");
const rightValue = document.getElementById("rightValue");
const formula = document.getElementById("formula");

// category load
Object.keys(units).forEach(c => {
  category.add(new Option(c, c));
});

// load units
function loadUnits() {
  leftUnit.innerHTML = "";
  rightUnit.innerHTML = "";

  const data = units[category.value];
  const list = Array.isArray(data) ? data : Object.keys(data);

  list.forEach(u => {
    leftUnit.add(new Option(u, u));
    rightUnit.add(new Option(u, u));
  });

  rightUnit.selectedIndex = 1;
  convert();
}

// temperature conversion
function toCelsius(val, from) {
  if (from === "Celsius") return val;
  if (from === "Fahrenheit") return (val - 32) * 5 / 9;
}

function fromCelsius(val, to) {
  if (to === "Celsius") return val;
  if (to === "Fahrenheit") return (val * 9 / 5) + 32;
}

function convertTemperature(val, from, to) {
  const celsius = toCelsius(val, from);
  return fromCelsius(celsius, to);
}

// main convert
function convert() {
  const value = parseFloat(leftValue.value) || 0;
  const data = units[category.value];
  let result;

  if (category.value === "Temperature") {
    result = convertTemperature(value, leftUnit.value, rightUnit.value);
  } else {
    result = value * data[leftUnit.value] / data[rightUnit.value];

    formula.textContent =
      `1 ${leftUnit.value} = ${(data[leftUnit.value] / data[rightUnit.value]).toFixed(4)} ${rightUnit.value}`;
  }

  rightValue.value = result.toFixed(4);
}

// reverse convert
function convertReverse() {
  const value = parseFloat(rightValue.value) || 0;
  const data = units[category.value];

  if (category.value === "Temperature") {
    leftValue.value =
      convertTemperature(value, rightUnit.value, leftUnit.value).toFixed(4);
  } else {
    leftValue.value =
      (value * data[rightUnit.value] / data[leftUnit.value]).toFixed(4);
  }
}

// events
category.addEventListener("change", loadUnits);
leftValue.addEventListener("input", convert);
rightValue.addEventListener("input", convertReverse);
leftUnit.addEventListener("change", convert);
rightUnit.addEventListener("change", convert);

// init
loadUnits();