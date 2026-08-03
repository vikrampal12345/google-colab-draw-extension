/**
 * ============================================================================
 * DRAW CELL
 * ============================================================================
 *
 * Responsibility:
 * - Creates a Draw Cell.
 * - Builds the Draw Cell layout.
 * - Manages the Draw Cell lifecycle.
 * - Inserts and removes Draw Cells.
 *
 * This file MUST NOT:
 * - Draw on the canvas
 * - Save notebook data
 * - Handle toolbar tools
 *
 * Owner:
 * Vikram
 * ============================================================================
 */

// canvas/DrawCell.js

import { ResizeManager } from "./ResizeManager.js";
export class DrawCell {
    constructor() {
        this.element = null;
    }
     
   create() {
        const cell = document.createElement("div");
        cell.className = "draw-cell";

        cell.addEventListener("click", (event) => {

            // Remove selection from other Draw Cells
            document.querySelectorAll(".draw-cell.selected").forEach((drawCell) => {
                drawCell.classList.remove("selected");
                drawCell.style.border = "1px solid #ccc";
            });

            // Select this Draw Cell
            cell.classList.add("selected");

            // Temporary visual indicator
            cell.style.border = "2px solid #1a73e8";

            console.log("Draw Cell Selected");

            event.stopPropagation();
        });

        // Temporary styles
        cell.style.border = "1px solid #ccc";
        cell.style.margin = "10px 0";

        cell.style.display = "flex";
        cell.style.flexDirection = "column";
        cell.style.height = "300px";

        // Header
        const header = document.createElement("div");
        header.style.display = "flex";
        header.style.justifyContent = "space-between";
        header.style.alignItems = "center";

        // Resize
        const resizeHandle = document.createElement("div");

        resizeHandle.className = "resize-handle";
        resizeHandle.textContent = "═════";

        // Title
        const title = document.createElement("h3");
        title.textContent = "Draw Cell";
        title.style.margin = "0";

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            this.remove();
        });

        // Add to header
        header.appendChild(title);
        header.appendChild(deleteButton);

        // Add header to cell
        cell.appendChild(header);

        const content = document.createElement("div");

        content.className = "draw-content";

        content.style.flex = "1";

        content.style.background = "#f8f8f8";

        content.style.borderTop = "1px solid #ddd";

        content.style.borderBottom = "1px solid #ddd";

        cell.appendChild(content);

        // Canvas will be added here later

        cell.appendChild(resizeHandle);
        const resizeManager = new ResizeManager();
        resizeManager.attach(cell, resizeHandle);

        this.element = cell;
        return cell;
    }
    

    // Insert the Draw Cell after a notebook cell
    insert(anchorElement) {
        // Create the DOM if it doesn't exist
        if (!this.element) {
            this.create();
        }

        // Safety check
        if (!anchorElement || !anchorElement.parentNode) {
            return;
        }

        // Insert after the focused notebook cell
        anchorElement.insertAdjacentElement("afterend", this.element);
    }

    // Remove the Draw Cell
    remove() {
        if (this.element) {
            this.element.remove();
            this.element = null;
        }
    }
}