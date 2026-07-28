# Git Workflow

Version: 1.0.0

---

# 1. Introduction

This document defines the Git workflow for the Google Colab Draw Extension.

The objective is to ensure that every contributor follows the same development process, minimizes merge conflicts, and maintains a clean project history.

---

# 2. Branch Strategy

The project follows a feature-branch workflow.

Repository Structure

main

↓

develop

↓

feature/*

↓

bugfix/*

↓

hotfix/*

---

# 3. Branch Purpose

## main

Purpose

- Stable production-ready code.
- Always deployable.

Rules

- Never commit directly.
- Only reviewed code is merged.

---

## develop

Purpose

- Integration branch.
- Contains completed features waiting for release.

Rules

- Merge only tested feature branches.

---

## feature/*

Purpose

Develop a single feature.

Examples

feature/draw-cell

feature/canvas

feature/toolbar

feature/history

feature/autosave

Rules

- One feature per branch.
- Merge after review.

---

## bugfix/*

Purpose

Fix non-critical bugs.

Example

bugfix/resize

---

## hotfix/*

Purpose

Fix production-critical issues.

Example

hotfix/storage-crash

---

# 4. Development Workflow

Every feature follows the same process.

Create Feature Branch

↓

Implement Feature

↓

Test

↓

Update Documentation

↓

Commit

↓

Push

↓

Code Review

↓

Merge into develop

↓

Release to main

---

# 5. Commit Message Convention

Every commit should begin with a type.

Supported Types

feat:

New feature

fix:

Bug fix

docs:

Documentation changes

style:

Formatting only

refactor:

Internal code improvement

test:

Testing changes

build:

Build configuration

chore:

Project maintenance

Examples

feat: add Draw Cell insertion

fix: prevent duplicate Draw button

docs: update system architecture

refactor: simplify DrawCell lifecycle

---

# 6. Pull Request Checklist

Before creating a Pull Request:

- Feature works correctly.
- No console errors.
- Documentation updated.
- Code follows project architecture.
- Manual testing completed.

---

# 7. Merge Rules

A branch should be merged only after:

- Successful testing.
- Documentation update.
- Code review.
- No unresolved conflicts.

---

# 8. Conflict Resolution

If two developers modify the same file:

1. Discuss the changes.
2. Understand both implementations.
3. Merge manually.
4. Test again.
5. Commit the resolved version.

Never overwrite another contributor's work without discussion.

---

# 9. Branch Ownership

Lead Developer

Responsible for:

- content.js
- canvas/
- storage/
- history/
- documentation

UI Developer

Responsible for:

- toolbar/
- styles/
- assets/

Shared Ownership

- manifest.json
- package.json
- vite.config.js

Changes to shared files should be discussed before merging.

---

# 10. Release Workflow

Feature Branch

↓

develop

↓

Testing

↓

main

↓

Version Tag

↓

Release

---

# 11. Versioning

The project follows Semantic Versioning.

Format

MAJOR.MINOR.PATCH

Examples

0.1.0

0.2.0

1.0.0

Meaning

MAJOR

Breaking changes

MINOR

New features

PATCH

Bug fixes

---

# 12. Git Best Practices

- Commit small, focused changes.
- Write meaningful commit messages.
- Pull before starting new work.
- Push regularly.
- Never commit broken code.
- Keep branches up to date.

---

# 13. Summary

Following this workflow ensures smooth collaboration, clean version history, and reliable releases.

---

## Last Updated

Date:
2026-07-28

Author:
Vikram Pal

Reviewed By:
Project Team