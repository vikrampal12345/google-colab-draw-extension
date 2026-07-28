# Coding Guidelines

Version: 1.0.0

---

# 1. Introduction

This document defines the coding standards for the Google Colab Draw Extension.

Every contributor must follow these guidelines to maintain code consistency, readability, and long-term maintainability.

---

# 2. General Principles

The project follows modern software engineering practices.

Core principles:

- Keep code simple.
- Prefer readability over cleverness.
- Write maintainable code.
- Write reusable code.
- Avoid unnecessary complexity.

---

# 3. Single Responsibility Principle

Every file should have only one responsibility.

Example

Correct

DrawCell.js

Responsible only for Draw Cell creation.

Incorrect

DrawCell.js

Creates Draw Cell

+

Handles drawing

+

Saves notebook

+

Manages toolbar

---

# 4. File Organization

Every JavaScript file should follow this order.

1. File Header Comment
2. Imports
3. Constants
4. Class Definition
5. Public Methods
6. Private Methods
7. Exports

---

# 5. Naming Conventions

## Files

Use PascalCase for class files.

Examples

DrawCell.js

CanvasView.js

HistoryManager.js

---

## Variables

Use camelCase.

Correct

drawCell

canvasElement

activeTool

Incorrect

Draw_Cell

DRAWCELL

myvariable

---

## Constants

Use UPPER_SNAKE_CASE.

Example

DEFAULT_BRUSH_SIZE

DRAW_CELL_CLASS

MAX_HISTORY_SIZE

---

## CSS Classes

Use kebab-case.

Example

draw-cell

draw-toolbar

draw-canvas

active-tool

---

# 6. Function Rules

Functions should do one task only.

Good

createCanvas()

Bad

createCanvasAndSaveAndResize()

---

# 7. Class Rules

Classes should have one responsibility.

Example

CanvasView

Creates canvas

Does NOT draw

DrawingEngine

Draws

Does NOT create HTML

---

# 8. Comments

Write comments only when they explain "why", not "what".

Good

// Prevent multiple Draw buttons after Colab rerenders.

Bad

// Create div

const div = document.createElement("div");

---

# 9. Code Style

Always use:

- const by default.
- let only when reassignment is required.
- Never use var.

Always use semicolons.

Use consistent indentation.

Keep lines reasonably short.

---

# 10. Error Handling

Handle expected errors gracefully.

Never allow one Draw Cell failure to crash the extension.

Use try/catch only where recovery is possible.

---

# 11. DOM Manipulation

Avoid repeated DOM queries.

Cache frequently used elements.

Do not modify unrelated DOM nodes.

---

# 12. Event Listeners

Every event listener should be removable.

Clean up listeners when a Draw Cell is deleted.

Avoid duplicate listeners.

---

# 13. Git Rules

One feature = One commit.

Commit message examples:

feat: add Draw Cell

fix: resolve resize bug

docs: update architecture

refactor: simplify DrawCell lifecycle

---

# 14. Testing Rules

Every completed feature must be tested before commit.

Testing includes:

- Feature works.
- No console errors.
- Existing functionality still works.

---

# 15. Documentation Rules

Update documentation whenever architecture changes.

Do not leave outdated documentation.

---

# 16. Code Review Checklist

Before pushing code, ask:

- Does this file have one responsibility?
- Is the code readable?
- Is there duplicate code?
- Can another developer understand this?
- Does it follow project architecture?
- Have I tested it?

If any answer is "No", improve the code before pushing.

---

# 17. Summary

Following these guidelines ensures that the project remains clean, scalable, and maintainable as it grows.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team