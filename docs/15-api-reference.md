# API Reference

Version: 1.0.0

---

# 1. Introduction

This document defines the public APIs exposed by each module of the Google Colab Draw Extension.

The purpose of this document is to:

- Standardize communication between modules.
- Prevent direct access to internal implementation.
- Simplify maintenance.
- Help contributors understand how to use each module.

Only public methods should appear in this document.

---

# 2. Content Module

## File

content.js

### initialize()

Description

Initializes the extension.

Parameters

None

Returns

None

---

### addDrawButton()

Description

Adds the Draw button to the Google Colab toolbar.

Parameters

None

Returns

None

---

### createDrawCell()

Description

Creates a new Draw Cell.

Parameters

Selected notebook cell

Returns

DrawCell instance

---

# 3. Draw Cell Module

## File

DrawCell.js

### constructor()

Creates a Draw Cell instance.

---

### create()

Creates the Draw Cell layout.

---

### insert(anchorCell)

Inserts the Draw Cell into the notebook.

Parameters

anchorCell

Returns

Draw Cell element

---

### remove()

Removes the Draw Cell.

---

# 4. Canvas Module

## File

CanvasView.js

### create()

Creates the HTML5 canvas.

---

### resize()

Updates canvas size.

---

### destroy()

Destroys the canvas.

---

# 5. Drawing Engine

## File

DrawingEngine.js

### startDrawing()

Starts drawing.

---

### draw()

Draws on the canvas.

---

### stopDrawing()

Stops drawing.

---

### clear()

Clears the canvas.

---

# 6. Toolbar

## File

Toolbar.js

### create()

Creates toolbar.

---

### show()

Shows toolbar.

---

### hide()

Hides toolbar.

---

# 7. Tool Manager

## File

ToolManager.js

### setTool(tool)

Sets the active drawing tool.

---

### getTool()

Returns the active tool.

---

# 8. Brush Manager

## File

BrushManager.js

### setBrushSize(size)

Updates brush size.

---

### getBrushSize()

Returns brush size.

---

# 9. Color Picker

## File

ColorPicker.js

### setColor(color)

Sets drawing color.

---

### getColor()

Returns selected color.

---

# 10. Resize Manager

## File

ResizeManager.js

### enable()

Enables resizing.

---

### disable()

Disables resizing.

---

# 11. History Manager

## File

HistoryManager.js

### push(state)

Stores history state.

---

### undo()

Moves to previous state.

---

### redo()

Moves to next state.

---

### clear()

Removes history.

---

# 12. Auto Save Manager

## File

AutoSaveManager.js

### enable()

Starts automatic saving.

---

### disable()

Stops automatic saving.

---

### save()

Saves drawing.

---

# 13. Restore Manager

## File

RestoreManager.js

### restore()

Restores drawings.

---

# 14. Notebook Storage

## File

NotebookStorage.js

### save(data)

Saves notebook drawing.

---

### load()

Loads notebook drawing.

---

### remove()

Removes notebook drawing.

---

# 15. Local Storage

## File

LocalStorage.js

### save(data)

Stores local backup.

---

### load()

Loads local backup.

---

### clear()

Clears local backup.

---

# 16. Future APIs

Future versions may introduce APIs for:

- Export
- Import
- Plugin system
- Touch input
- Collaboration

---

# 17. Summary

Only documented public methods should be used by other modules.

Internal methods must remain private to maintain encapsulation.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team