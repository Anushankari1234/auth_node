import { Calculator } from "./calculator.js";

const calculator = new Calculator();
const display = document.querySelector("#display");
const history = document.querySelector("#history");
const keypad = document.querySelector(".keypad");

function render() {
  const state = calculator.getState();
  display.value = state.display;
  history.textContent = state.history;
}

function applyAction(action, value) {
  if (action === "digit") calculator.inputDigit(value);
  if (action === "decimal") calculator.inputDecimal();
  if (action === "operator") calculator.chooseOperator(value);
  if (action === "equals") calculator.equals();
  if (action === "clear") calculator.clear();
  if (action === "delete") calculator.deleteDigit();
  render();
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  applyAction(button.dataset.action, button.dataset.value);
});

window.addEventListener("keydown", (event) => {
  const digit = event.key.match(/^\d$/)?.[0];
  if (digit) applyAction("digit", digit);
  else if (event.key === ".") applyAction("decimal");
  else if (["+", "-", "*", "/"].includes(event.key)) applyAction("operator", event.key);
  else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    applyAction("equals");
  } else if (event.key === "Backspace") applyAction("delete");
  else if (event.key === "Escape" || event.key.toLowerCase() === "c") applyAction("clear");
});

render();
