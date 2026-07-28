# Module Design

Version: 1.0.0

---

# 1. Introduction

This document defines the design of every major module in the Google Colab Draw Extension.

Each module has a single responsibility and communicates with other modules only through public methods.

The architecture follows the Single Responsibility Principle (SRP) and Separation of Concerns (SoC).

---

# 2. Module Overview

| Module | Responsibility |
|----------|----------------|
| content | Google Colab integration |
| canvas | Draw Cell and Canvas |
| toolbar | Drawing tools UI |
| history | Undo / Redo |
| storage | Save and Restore |
| utils | Shared helper functions |

---

# 3. Content Module

Folder

```
content.js
```

Responsibility

- Detect Google Colab.
- Insert Draw button.
- Detect selected notebook cell.
- Create Draw Cell.

Dependencies

- DrawCell

Must NOT

- Draw on canvas
- Save data
- Manage toolbar

Public Methods

- initialize()
- addDrawButton()
- createDrawCell()

---

# 4. Canvas Module

Folder

```
canvas/
```

Files

DrawCell.js

Responsibilities

- Create Draw Cell
- Remove Draw Cell
- Manage lifecycle

Public Methods

- constructor()
- insert()
- remove()

---

CanvasView.js

Responsibilities

- Create HTML5 Canvas
- Resize Canvas

Public Methods

- create()
- resize()
- destroy()

---

DrawingEngine.js

Responsibilities

- Draw
- Erase
- Brush rendering

Public Methods

- startDrawing()
- draw()
- stopDrawing()

---

ResizeManager.js

Responsibilities

- Resize Draw Cell
- Resize Canvas

Public Methods

- enable()
- disable()

---

# 5. Toolbar Module

Folder

```
toolbar/
```

Toolbar.js

Responsibilities

- Build toolbar
- Display buttons

Public Methods

- create()
- show()
- hide()

---

ToolManager.js

Responsibilities

- Active tool
- Tool switching

Public Methods

- setTool()
- getTool()

---

BrushManager.js

Responsibilities

- Brush size
- Brush style

Public Methods

- setBrushSize()
- getBrushSize()

---

ColorPicker.js

Responsibilities

- Select drawing color

Public Methods

- setColor()
- getColor()

---

ShapeManager.js

Responsibilities

- Future drawing shapes

Public Methods

- createShape()

---

# 6. History Module

Folder

```
history/
```

HistoryManager.js

Responsibilities

- Undo
- Redo

Public Methods

- push()
- undo()
- redo()
- clear()

---

# 7. Storage Module

Folder

```
storage/
```

AutoSaveManager.js

Responsibilities

- Detect drawing changes
- Schedule save operations

Public Methods

- enable()
- disable()
- save()

---

RestoreManager.js

Responsibilities

- Restore notebook drawings

Public Methods

- restore()

---

NotebookStorage.js

Responsibilities

- Read notebook data
- Write notebook data

Public Methods

- save()
- load()
- remove()

---

LocalStorage.js

Responsibilities

- Backup storage

Public Methods

- save()
- load()
- clear()

---

# 8. Utils Module

Folder

```
utils/
```

DOM.js

Responsibilities

- DOM helper methods

Events.js

Responsibilities

- Event helper methods

Constants.js

Responsibilities

- Shared constants

Logger.js

Responsibilities

- Logging

---

# 9. Module Communication Rules

Modules should communicate only through public methods.

Allowed Communication

content

↓

DrawCell

↓

CanvasView

↓

DrawingEngine

↓

Storage

Avoid direct communication between unrelated modules.

Example

Toolbar should never directly modify notebook storage.

---

# 10. Dependency Rules

Every module should have low coupling.

Good Example

content

↓

DrawCell

↓

Canvas

Bad Example

Toolbar

↓

NotebookStorage

---

# 11. Future Modules

Future versions may introduce:

- ExportManager
- TouchManager
- PluginManager
- CollaborationManager
- ShortcutManager

These modules should integrate without changing the existing architecture.

---

# 12. Summary

Each module owns one responsibility and exposes only the methods necessary for collaboration.

This design simplifies maintenance, testing, debugging, and future development.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team