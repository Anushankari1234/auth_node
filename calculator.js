const operators = new Set(["+", "-", "*", "/"]);

export class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.currentInput = "0";
    this.previousValue = null;
    this.operator = null;
    this.history = "";
    this.awaitingOperand = false;
    this.error = null;
  }

  inputDigit(digit) {
    if (!/^\d$/.test(digit)) return;

    if (this.error || this.awaitingOperand) {
      this.currentInput = digit;
      this.awaitingOperand = false;
      this.error = null;
      return;
    }

    this.currentInput = this.currentInput === "0" ? digit : `${this.currentInput}${digit}`;
  }

  inputDecimal() {
    if (this.error || this.awaitingOperand) {
      this.currentInput = "0.";
      this.awaitingOperand = false;
      this.error = null;
      return;
    }

    if (!this.currentInput.includes(".")) {
      this.currentInput = `${this.currentInput}.`;
    }
  }

  deleteDigit() {
    if (this.error || this.awaitingOperand) return;

    this.currentInput = this.currentInput.length > 1 ? this.currentInput.slice(0, -1) : "0";
    if (this.currentInput === "-") this.currentInput = "0";
  }

  chooseOperator(nextOperator) {
    if (!operators.has(nextOperator) || this.error) return;

    const inputValue = Number(this.currentInput);
    if (this.operator && !this.awaitingOperand) {
      const result = this.#calculate(this.previousValue, inputValue, this.operator);
      if (result === null) return;
      this.previousValue = result;
      this.currentInput = formatNumber(result);
    } else if (this.previousValue === null) {
      this.previousValue = inputValue;
    }

    this.operator = nextOperator;
    this.history = `${formatNumber(this.previousValue)} ${symbolFor(nextOperator)}`;
    this.awaitingOperand = true;
  }

  equals() {
    if (!this.operator || this.awaitingOperand || this.error) return;

    const result = this.#calculate(this.previousValue, Number(this.currentInput), this.operator);
    if (result === null) return;

    this.history = `${formatNumber(this.previousValue)} ${symbolFor(this.operator)} ${this.currentInput} =`;
    this.currentInput = formatNumber(result);
    this.previousValue = null;
    this.operator = null;
    this.awaitingOperand = true;
  }

  getState() {
    return {
      display: this.error ?? this.currentInput,
      history: this.history,
    };
  }

  #calculate(left, right, operator) {
    if (operator === "/" && right === 0) {
      this.error = "Cannot divide by zero";
      this.history = "";
      this.previousValue = null;
      this.operator = null;
      this.awaitingOperand = true;
      return null;
    }

    const result = ({
      "+": left + right,
      "-": left - right,
      "*": left * right,
      "/": left / right,
    })[operator];

    if (!Number.isFinite(result)) {
      this.error = "Result is too large";
      this.history = "";
      this.previousValue = null;
      this.operator = null;
      this.awaitingOperand = true;
      return null;
    }

    return Number(result.toPrecision(12));
  }
}

export function symbolFor(operator) {
  return { "/": "÷", "*": "×" }[operator] ?? operator;
}

export function formatNumber(value) {
  return Object.is(value, -0) ? "0" : String(value);
}
