# Folder Structure

Version: 1.0.0

---

# 1. Introduction

This document describes the folder structure of the Google Colab Draw Extension.

The project follows a modular architecture where each folder has a single responsibility.

Every developer must follow this structure to keep the codebase clean, maintainable, and scalable.

---

# 2. Project Structure

```
colab-draw-extension/
│
├── manifest.json
├── content.js
├── package.json
├── vite.config.js
│
├── canvas/
├── toolbar/
├── history/
├── storage/
├── utils/
├── styles/
├── docs/
├── assets/
└── tests/
```

---

# 3. Root Directory

## manifest.json

Responsibility

- Chrome Extension configuration
- Permissions
- Content script registration

---

## content.js

Responsibility

- Entry point of the extension
- Inject Draw button
- Detect selected notebook cell
- Create Draw Cell

Must NOT contain

- Drawing logic
- Canvas logic
- Storage logic

---

## package.json

Responsibility

- Project dependencies
- Build scripts
- Project metadata

---

## vite.config.js

Responsibility

- Configure project build process
- Generate production build

---

# 4. canvas/

Purpose

Contains everything related to Draw Cells and drawing.

Files

## DrawCell.js

Responsible for

- Draw Cell creation
- Draw Cell lifecycle
- Insert and remove Draw Cells

---

## CanvasView.js

Responsible for

- HTML5 Canvas creation
- Canvas rendering
- Canvas resizing

---

## DrawingEngine.js

Responsible for

- Drawing logic
- Pen
- Eraser
- Brush rendering

---

## ResizeManager.js

Responsible for

- Resize Draw Cell
- Resize Canvas

---

# 5. toolbar/

Purpose

Contains all toolbar-related components.

Files

## Toolbar.js

Responsible for

- Toolbar UI
- Toolbar layout

---

## ToolManager.js

Responsible for

- Active drawing tool
- Tool switching

---

## ColorPicker.js

Responsible for

- Color selection

---

## BrushManager.js

Responsible for

- Brush size
- Brush type

---

## ShapeManager.js

Responsible for

- Rectangle
- Circle
- Line
- Arrow
- Future drawing tools

---

# 6. history/

Purpose

Manages drawing history.

Files

## HistoryManager.js

Responsible for

- Undo
- Redo

---

# 7. storage/

Purpose

Responsible for data persistence.

Files

## AutoSaveManager.js

Responsible for

- Detect drawing changes
- Automatically trigger save operations

---

## RestoreManager.js

Responsible for

- Restore drawings
- Recreate Draw Cells

---

## NotebookStorage.js

Responsible for

- Save data inside Google Colab notebooks
- Read notebook drawing data

---

## LocalStorage.js

Responsible for

- Local backup
- Temporary storage

---

# 8. utils/

Purpose

Contains reusable helper functions.

Files

## DOM.js

DOM helper functions.

---

## Events.js

Event helper functions.

---

## Constants.js

Project constants.

---

## Logger.js

Logging utilities.

---

# 9. styles/

Purpose

Contains project styles.

Files

## draw.css

Draw Cell styling.

---

## toolbar.css

Toolbar styling.

---

## canvas.css

Canvas styling.

---

# 10. assets/

Purpose

Project assets.

Examples

- Icons
- Images
- SVG files

---

# 11. docs/

Purpose

Project documentation.

Contains

- Architecture
- Roadmap
- Design Decisions
- API
- Requirements

---

# 12. tests/

Purpose

Contains future automated tests.

Examples

- Unit Tests
- Integration Tests
- UI Tests

---

# 13. Folder Rules

Every folder must follow these rules.

- One responsibility.
- No duplicate code.
- No unrelated files.
- Reusable modules only.
- Clear naming.

---

# 14. Summary

The folder structure is designed to support long-term scalability.

Each folder owns a single responsibility, allowing multiple developers to work independently without creating unnecessary dependencies.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team