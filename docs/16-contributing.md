# Contributing Guide

Version: 1.0.0

---

# 1. Welcome

Thank you for contributing to the Google Colab Draw Extension.

This document explains how contributors should work on the project to ensure consistency, maintainability, and code quality.

---

# 2. Before You Start

Before writing any code:

- Read the project documentation.
- Understand the system architecture.
- Review the module responsibilities.
- Follow the coding guidelines.
- Select a task from the development roadmap.

Do not start implementing features without understanding the architecture.

---

# 3. Development Workflow

Every contribution should follow this process:

Read Documentation

↓

Create Feature Branch

↓

Implement Feature

↓

Test Feature

↓

Update Documentation

↓

Commit Changes

↓

Create Pull Request

↓

Code Review

↓

Merge

---

# 4. Project Setup

Requirements

- Google Chrome
- Visual Studio Code
- Node.js
- Git

Clone Repository

```bash
git clone <repository-url>
```

Install Dependencies

```bash
npm install
```

Start Development

```bash
npm run dev
```

Build Project

```bash
npm run build
```

---

# 5. Branch Naming

Use meaningful branch names.

Examples

feature/draw-cell

feature/canvas

feature/history

feature/autosave

bugfix/resize

hotfix/storage

---

# 6. Commit Messages

Use clear commit messages.

Examples

feat: add Draw Cell

feat: implement canvas rendering

fix: resolve resize issue

docs: update API reference

refactor: simplify DrawCell lifecycle

---

# 7. Coding Standards

Every contribution must follow:

- Coding Guidelines
- Folder Structure
- Module Design
- API Reference

Avoid duplicate code.

Keep functions small and focused.

Follow the Single Responsibility Principle.

---

# 8. Testing

Before submitting code:

- Test manually.
- Verify there are no console errors.
- Ensure existing features still work.
- Update the testing checklist if needed.

---

# 9. Documentation

Documentation is part of every feature.

Whenever architecture or behavior changes:

- Update relevant documentation.
- Record design decisions.
- Update API reference if public methods change.

---

# 10. Pull Request Checklist

Before requesting a review:

- Feature works correctly.
- Code follows project architecture.
- Documentation updated.
- Manual testing completed.
- Commit history is clean.

---

# 11. Code Review

Every Pull Request should be reviewed for:

- Correctness
- Readability
- Maintainability
- Performance
- Architecture
- Documentation

Review comments should be addressed before merging.

---

# 12. Communication

If multiple contributors work on related modules:

- Discuss the design before implementation.
- Avoid duplicate work.
- Resolve merge conflicts together.

Respect other contributors' code and decisions.

---

# 13. Reporting Issues

When reporting a bug, include:

- Description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser version
- Extension version
- Console errors
- Screenshots (if applicable)

---

# 14. Summary

Contributions should improve the project while maintaining code quality, consistency, and documentation.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team