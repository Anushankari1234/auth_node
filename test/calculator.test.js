import test from "node:test";
import assert from "node:assert/strict";
import { Calculator } from "../calculator.js";

function press(calculator, keys) {
  for (const key of keys) {
    if (/^\d$/.test(key)) calculator.inputDigit(key);
    else if (key === ".") calculator.inputDecimal();
    else if (["+", "-", "*", "/"].includes(key)) calculator.chooseOperator(key);
    else if (key === "=") calculator.equals();
  }
}

test("evaluates basic calculations and records the expression", () => {
  const calculator = new Calculator();
  press(calculator, ["1", "2", "+", "3", "="]);

  assert.deepEqual(calculator.getState(), {
    display: "15",
    history: "12 + 3 =",
  });
});

test("evaluates chained operators from left to right", () => {
  const calculator = new Calculator();
  press(calculator, ["8", "/", "2", "*", "3", "="]);

  assert.equal(calculator.getState().display, "12");
});

test("supports decimals without duplicating the decimal separator", () => {
  const calculator = new Calculator();
  press(calculator, ["1", ".", "5", ".", "+", "2", ".", "5", "="]);

  assert.equal(calculator.getState().display, "4");
});

test("shows an error for division by zero and accepts a fresh input", () => {
  const calculator = new Calculator();
  press(calculator, ["4", "/", "0", "="]);
  assert.equal(calculator.getState().display, "Cannot divide by zero");

  calculator.inputDigit("7");
  assert.equal(calculator.getState().display, "7");
});

test("deletes digits and clears the calculation", () => {
  const calculator = new Calculator();
  press(calculator, ["4", "2"]);
  calculator.deleteDigit();
  assert.equal(calculator.getState().display, "4");

  calculator.clear();
  assert.deepEqual(calculator.getState(), { display: "0", history: "" });
});
