import { createCalculatorEngine } from "./calculator-engine.js";

const BUTTON_LAYOUT = [
  ["C", "DEL", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", ".", null, null]
];

const engine = createCalculatorEngine();

function createButton(token) {
  if (token === null) {
    const spacer = document.createElement("div");
    spacer.className = "pad-spacer";
    spacer.setAttribute("aria-hidden", "true");
    return spacer;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = `pad-button pad-button--${classifyToken(token)}`;
  button.dataset.token = token;
  button.textContent = token;
  button.setAttribute("aria-label", labelForToken(token));
  return button;
}

function classifyToken(token) {
  if (/^[0-9.]$/.test(token)) {
    return "input";
  }

  if (token === "=") {
    return "accent";
  }

  return "action";
}

function labelForToken(token) {
  switch (token) {
    case "C":
      return "Clear";
    case "DEL":
      return "Delete";
    case "*":
      return "Multiply";
    case "/":
      return "Divide";
    case "=":
      return "Equals";
    default:
      return token;
  }
}

function render(snapshot) {
  const expression = document.querySelector("[data-expression]");
  const display = document.querySelector("[data-display]");

  expression.textContent = snapshot.expression || "\u00A0";
  display.textContent = snapshot.display;
}

function mapKeyboardToken(key) {
  if (/^[0-9]$/.test(key)) {
    return key;
  }

  if (["+", "-", "*", "/", ".", "Enter", "Backspace", "Escape"].includes(key)) {
    return key;
  }

  return null;
}

function mount() {
  const pad = document.querySelector("[data-pad]");

  BUTTON_LAYOUT.flat().forEach((token) => {
    pad.append(createButton(token));
  });

  pad.addEventListener("click", (event) => {
    const token = event.target.closest("button")?.dataset.token;
    if (!token) {
      return;
    }

    render(engine.input(token));
  });

  window.addEventListener("keydown", (event) => {
    const token = mapKeyboardToken(event.key);
    if (!token) {
      return;
    }

    event.preventDefault();
    render(engine.input(token));
  });

  render(engine.getSnapshot());
}

mount();
