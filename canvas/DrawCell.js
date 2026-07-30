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


export class DrawCell {
    constructor() {
        this.element = null;
    }
     
   create() {
        const cell = document.createElement("div");
        cell.className = "draw-cell";

        // Temporary styles
        cell.style.border = "1px solid #ccc";
        cell.style.padding = "10px";
        cell.style.margin = "10px 0";

        // Header
        const header = document.createElement("div");
        header.style.display = "flex";
        header.style.justifyContent = "space-between";
        header.style.alignItems = "center";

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