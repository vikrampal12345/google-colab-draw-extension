# Google Colab Draw Extension

A production-quality Chrome Extension that adds a **Draw Cell** to Google Colab notebooks, allowing users to create handwritten notes, diagrams, flowcharts, and sketches directly inside a notebook.

---

# Overview

Google Colab currently supports only two notebook cell types:

- Code Cell
- Text Cell

There is no native drawing capability.

This project introduces a new **Draw Cell**, enabling users to draw without leaving Google Colab.

The extension is designed with a modular architecture, making it scalable, maintainable, and easy to extend.

---

# Features

## Current Features (Version 1.0)

- Draw Button
- Draw Cell
- HTML5 Canvas
- Pen Tool
- Eraser Tool
- Brush Size
- Color Picker
- Resize Draw Cell
- Undo
- Redo
- Auto Save
- Restore Drawings

---

## Planned Features

- Shapes
- Text Tool
- Image Import
- Export PNG
- Export SVG
- Infinite Canvas
- Keyboard Shortcuts
- Touch Support
- Plugin System
- Collaboration

---

# Project Architecture

```text
Google Colab
        │
        ▼
Chrome Extension
        │
        ▼
content.js
        │
        ▼
DrawCell
        │
        ▼
CanvasView
        │
        ▼
DrawingEngine
        │
        ▼
Storage
```

For detailed architecture, see the documentation in the `docs/` directory.

---

# Project Structure

```text
colab-draw-extension/
│
├── assets/
├── canvas/
├── docs/
├── history/
├── storage/
├── styles/
├── toolbar/
├── utils/
│
├── manifest.json
├── content.js
├── package.json
├── vite.config.js
└── README.md
```

---

# Getting Started

## Prerequisites

- Google Chrome
- Node.js
- Git
- Visual Studio Code

## Clone the Repository

```bash
git clone https://github.com/vikrampal12345/colab-draw-extension.git
cd colab-draw-extension
```

## Install Dependencies

```bash
npm install
```

## Start Development

```bash
npm run dev
```

## Build the Extension

```bash
npm run build
```

---

# Documentation

Project documentation is available in the `docs/` directory.

Documents include:

- Project Overview
- Problem Statement
- Project Goals
- Functional Requirements
- Non-Functional Requirements
- System Architecture
- Folder Structure
- Module Design
- Data Flow
- Development Roadmap
- Coding Guidelines
- Git Workflow
- Testing Strategy
- Debugging Log
- Design Decisions
- API Reference
- Contributing Guide
- Future Features
- Risk Analysis

---

# Development Roadmap

## Phase 1

Project Planning and Documentation

Status: Completed

## Phase 2

Extension Foundation

Components:

- Manifest
- Content Script
- Draw Button
- Draw Cell

Status: In Progress

## Phase 3

Drawing System

Components:

- HTML5 Canvas
- Drawing Engine

## Phase 4

User Interface

Components:

- Toolbar
- Resize
- Undo
- Redo

## Phase 5

Storage

Components:

- Auto Save
- Restore

## Phase 6

Testing and Release

Components:

- Testing
- Performance Optimization
- Production Release

---

# Development Team

## Lead Developer

Vikram Pal

Responsibilities:

- Project Architecture
- Content Script
- Draw Cell
- Canvas
- Drawing Engine
- Storage
- Documentation

## Contributor

Responsibilities:

- Toolbar
- UI Components
- Color Picker
- Brush Controls

---

# Contributing

Please read the contributing guide before submitting changes.

Refer to:

```
docs/16-contributing.md
```

---

# License

This project is licensed under the MIT License.

---

# Project Status

| Phase | Status |
|--------|--------|
| Planning | Completed |
| Documentation | Completed |
| Architecture | Completed |
| Development | In Progress |
| Testing | Planned |
| Release | Planned |

---

# Vision

The goal of this project is to make drawing inside Google Colab as seamless as writing code.

The extension is designed with a focus on clean architecture, modular development, high performance, and long-term maintainability.