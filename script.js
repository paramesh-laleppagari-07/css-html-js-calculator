
const display = document.getElementById("calc-display");
// select all buttons inside .buttons so we don't rely on a specific class name
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput;
}

function safeEvaluate(expr) {
  // Basic safety & usability: avoid evaluating if expression starts/ends with an operator
  // Operators considered: + - * / .
  if (!expr) return "";
  // don't allow consecutive operator at end
  if (/[\+\-\*\/\.]$/.test(expr)) {
    // remove trailing operator
    expr = expr.slice(0, -1);
  }
  try {
    // Use eval for simplicity — this is fine for local demos.
    // If you later expose expression input from untrusted sources, replace with a proper parser.
    const result = /* eslint-disable no-eval */ eval(expr);
    return result === undefined ? "" : result.toString();
  } catch (err) {
    return "Error";
  }
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");

    if (value === "AC") {
      currentInput = "";
      updateDisplay();
      return;
    }

    if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
      return;
    }

    if (value === "%") {
      // treat % as percent of current number.
      // if current input is an expression, evaluate it first
      if (!currentInput) return;
      const evaled = safeEvaluate(currentInput);
      if (evaled === "Error" || evaled === "") {
        currentInput = "";
        display.value = "Error";
      } else {
        currentInput = (parseFloat(evaled) / 100).toString();
        updateDisplay();
      }
      return;
    }

    if (value === "=") {
      if (!currentInput) return;
      const result = safeEvaluate(currentInput);
      display.value = result;
      // if error, reset input; otherwise keep result as new input
      currentInput = result === "Error" ? "" : result;
      return;
    }

    // Append number/operator
    currentInput += value;
    updateDisplay();
  });
});
