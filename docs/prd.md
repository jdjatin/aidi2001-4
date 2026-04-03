# Product Requirements Document

## Problem Statement

The user wants a very small proof-of-concept project that is still real enough to exercise a lightweight product workflow. The project should be easy to run in a browser, support a familiar calculator interaction model, and be structured clearly enough to demonstrate requirements writing, issue slicing, test-driven development, and architecture improvement.

## Solution

Build a static browser calculator that behaves like a handheld calculator. It will support digits, decimal input, the four basic arithmetic operators, clear, delete, keyboard input, and a visible expression-in-progress. The core state transitions will live in a single calculator engine module with a small public API, while the browser layer remains a thin adapter around that engine.

## User Stories

1. As a user, I want to click number buttons, so that I can enter operands visually.
2. As a user, I want to use `+`, `-`, `*`, and `/`, so that I can perform basic arithmetic.
3. As a user, I want to use decimal values, so that I can calculate non-integer amounts.
4. As a user, I want to press `=`, so that I can evaluate the current operation.
5. As a user, I want to see the current number I am entering, so that I know what input the calculator has registered.
6. As a user, I want to see the pending operation and prior operand, so that I understand the expression in progress.
7. As a user, I want a clear action, so that I can reset the entire calculator state quickly.
8. As a user, I want a delete or backspace action, so that I can correct the current entry without starting over.
9. As a user, I want keyboard input support, so that I can use the calculator without clicking every button.
10. As a user, I want divide-by-zero handling, so that the app fails predictably instead of showing a broken result.
11. As a user, I want repeated calculations to remain responsive and understandable, so that I can continue working after each result.
12. As a user, I want the app to look clean on desktop and mobile, so that it still feels usable as a browser proof of concept.

## Implementation Decisions

- The app will use handheld-calculator interaction rather than freeform expression parsing.
- A deep calculator engine module will own all state transitions and arithmetic behavior.
- The engine interface will stay small: input a token, clear state, and read a snapshot suitable for rendering.
- The UI layer will map clicks and keyboard events into engine tokens and render the returned snapshot.
- Error handling will be represented as user-facing display text rather than thrown UI errors.
- The app will be static and dependency-light to keep the proof of concept easy to run locally.

## Testing Decisions

- Good tests will verify public calculator behavior through the engine interface, not internal helper functions or internal state shape.
- The calculator engine module will be tested because it owns the meaningful behavior and can be exercised without a browser.
- Tests will cover digit entry, decimal handling, operator flow, evaluation, delete, clear, keyboard-mapped tokens, and divide-by-zero behavior.
- Prior art for these tests is the handheld-calculator interaction model itself: each test should read like an executable user behavior specification.

## Out of Scope

- Scientific functions
- Parentheses and full expression parsing
- Persistent calculation history
- Memory buttons
- Themes, localization, or accessibility audits beyond sensible semantic HTML
- Backend services or data storage

## Further Notes

- Because this repository is not connected to GitHub issue workflows, the PRD is stored locally instead of being submitted as a GitHub issue.
- The project is intentionally small, but the structure should still show a clear separation between domain logic and UI wiring.
