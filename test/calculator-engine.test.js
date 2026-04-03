import test from "node:test";
import assert from "node:assert/strict";

import { createCalculatorEngine } from "../src/calculator-engine.js";

test("enters digits and decimals into the display", () => {
  const engine = createCalculatorEngine();

  engine.input("1");
  engine.input("2");
  engine.input(".");
  const snapshot = engine.input("5");

  assert.deepEqual(snapshot, {
    display: "12.5",
    expression: "",
    isError: false
  });
});

test("evaluates a basic operation and shows the expression", () => {
  const engine = createCalculatorEngine();

  engine.input("7");
  engine.input("+");
  engine.input("5");
  const snapshot = engine.input("=");

  assert.deepEqual(snapshot, {
    display: "12",
    expression: "12 =",
    isError: false
  });
});

test("supports chained operator updates before the next operand", () => {
  const engine = createCalculatorEngine();

  engine.input("9");
  engine.input("+");
  const snapshot = engine.input("*");

  assert.deepEqual(snapshot, {
    display: "9",
    expression: "9 *",
    isError: false
  });
});

test("deletes the current digit without clearing the whole state", () => {
  const engine = createCalculatorEngine();

  engine.input("4");
  engine.input("2");
  const snapshot = engine.input("DEL");

  assert.deepEqual(snapshot, {
    display: "4",
    expression: "",
    isError: false
  });
});

test("clears the calculator state", () => {
  const engine = createCalculatorEngine();

  engine.input("8");
  engine.input("/");
  engine.input("2");
  const snapshot = engine.clear();

  assert.deepEqual(snapshot, {
    display: "0",
    expression: "",
    isError: false
  });
});

test("enters control tokens used by keyboard bindings", () => {
  const engine = createCalculatorEngine();

  engine.input("6");
  engine.input("*");
  engine.input("3");
  const snapshot = engine.input("Enter");

  assert.deepEqual(snapshot, {
    display: "18",
    expression: "18 =",
    isError: false
  });
});

test("surfaces divide-by-zero as an error state", () => {
  const engine = createCalculatorEngine();

  engine.input("9");
  engine.input("/");
  engine.input("0");
  const snapshot = engine.input("=");

  assert.deepEqual(snapshot, {
    display: "Error",
    expression: "Cannot divide by zero",
    isError: true
  });
});
