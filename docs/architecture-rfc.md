# Architecture Improvement RFC

## Candidate Improvement

Deepen the calculator engine module so all interaction rules live behind a tiny interface and the browser layer remains a shallow adapter.

## Problem Space

In a small browser app, the common failure mode is letting DOM event handlers accumulate business rules. That produces a shallow architecture where click handlers, keyboard handlers, rendering, and arithmetic logic all know too much about one another. Tests then drift toward DOM detail instead of user behavior.

## Chosen Interface

The engine exposes a narrow boundary:

- `createCalculatorEngine()`
- `engine.input(token)`
- `engine.clear()`
- `engine.getSnapshot()`

This hides:

- operand entry rules
- decimal normalization
- operator sequencing
- repeated evaluation behavior
- error transitions such as divide by zero
- what should appear in the main and secondary displays

## Why This Is Better

- The UI layer only translates browser events into tokens and renders snapshots.
- Tests can target the public behavior without mocking the DOM.
- Most future features, such as percent or sign toggle, can be added inside the engine without widening the UI contract.

## Follow-Up Refactor Decision

The proof of concept will start with this deep module design immediately, then validate it by keeping the browser entry file intentionally thin. No additional split is needed unless the renderer itself becomes stateful.
