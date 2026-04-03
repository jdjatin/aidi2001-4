const INITIAL_STATE = Object.freeze({
  display: "0",
  expression: "",
  accumulator: null,
  pendingOperator: null,
  overwriteDisplay: false,
  error: null
});

function isDigit(token) {
  return /^[0-9]$/.test(token);
}

function isOperator(token) {
  return ["+", "-", "*", "/"].includes(token);
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  const normalized = Object.is(value, -0) ? 0 : value;
  return Number.isInteger(normalized)
    ? String(normalized)
    : String(Number(normalized.toFixed(12)));
}

function compute(left, operator, right) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? null : left / right;
    default:
      return right;
  }
}

function cloneState(state) {
  return { ...state };
}

function createSnapshot(state) {
  return {
    display: state.display,
    expression: state.expression,
    isError: state.error !== null
  };
}

export function createCalculatorEngine() {
  let state = cloneState(INITIAL_STATE);

  function reset() {
    state = cloneState(INITIAL_STATE);
  }

  function setError() {
    state = {
      ...cloneState(INITIAL_STATE),
      display: "Error",
      expression: "Cannot divide by zero",
      error: "divide-by-zero"
    };
  }

  function currentValue() {
    return Number(state.display);
  }

  function commitOperation(nextOperator) {
    const right = currentValue();

    if (state.accumulator === null || state.pendingOperator === null) {
      state.accumulator = right;
    } else {
      const result = compute(state.accumulator, state.pendingOperator, right);
      if (result === null) {
        setError();
        return;
      }
      state.accumulator = result;
      state.display = formatNumber(result);
    }

    state.pendingOperator = nextOperator;
    state.expression = nextOperator === null
      ? `${formatNumber(state.accumulator)} =`
      : `${formatNumber(state.accumulator)} ${nextOperator}`;
    state.overwriteDisplay = true;
  }

  function inputDigit(token) {
    if (state.error) {
      reset();
    }

    if (state.overwriteDisplay) {
      state.display = token;
      state.overwriteDisplay = false;
      return;
    }

    state.display = state.display === "0" ? token : `${state.display}${token}`;
  }

  function inputDecimal() {
    if (state.error) {
      reset();
    }

    if (state.overwriteDisplay) {
      state.display = "0.";
      state.overwriteDisplay = false;
      return;
    }

    if (!state.display.includes(".")) {
      state.display = `${state.display}.`;
    }
  }

  function inputOperator(token) {
    if (state.error) {
      reset();
      return;
    }

    if (state.pendingOperator !== null && state.overwriteDisplay) {
      state.pendingOperator = token;
      state.expression = `${formatNumber(state.accumulator)} ${token}`;
      return;
    }

    commitOperation(token);
  }

  function evaluate() {
    if (state.error) {
      reset();
      return;
    }

    if (state.pendingOperator === null) {
      state.expression = `${state.display} =`;
      state.overwriteDisplay = true;
      return;
    }

    commitOperation(null);
  }

  function deleteDigit() {
    if (state.error) {
      reset();
      return;
    }

    if (state.overwriteDisplay) {
      return;
    }

    if (state.display.length === 1 || (state.display.length === 2 && state.display.startsWith("-"))) {
      state.display = "0";
      return;
    }

    state.display = state.display.slice(0, -1);
  }

  return {
    input(token) {
      if (isDigit(token)) {
        inputDigit(token);
        return createSnapshot(state);
      }

      if (token === ".") {
        inputDecimal();
        return createSnapshot(state);
      }

      if (isOperator(token)) {
        inputOperator(token);
        return createSnapshot(state);
      }

      if (token === "=" || token === "Enter") {
        evaluate();
        return createSnapshot(state);
      }

      if (token === "Backspace" || token === "DEL") {
        deleteDigit();
        return createSnapshot(state);
      }

      if (token === "Escape" || token === "C" || token === "c") {
        reset();
        return createSnapshot(state);
      }

      return createSnapshot(state);
    },
    clear() {
      reset();
      return createSnapshot(state);
    },
    getSnapshot() {
      return createSnapshot(state);
    }
  };
}
