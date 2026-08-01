// Entry point (injects into Colab)

/**
 * ============================================================================
 * CONTENT SCRIPT
 * ============================================================================
 *
 * Responsibility:
 * - Entry point of the extension.
 * - Runs only on Google Colab pages.
 * - Injects the Draw button into the Colab toolbar.
 * - Detects the currently selected notebook cell.
 * - Creates and inserts a Draw Cell.
 *
 * This file MUST NOT contain:
 * - Drawing logic
 * - Canvas logic
 * - Resize logic
 * - Auto Save logic
 * - Toolbar logic
 *
 * Owner:
 * Vikram
 * ============================================================================
 */



console.log("Colab Draw Extension Loaded");

import { DrawCell } from "./canvas/DrawCell.js";
import { Toolbar } from "./toolbar/Toolbar.js";

// Create only one DrawCell instance
// let drawCell = null;

function openDrawCell() {

    console.log("Draw button clicked");

    const focusedCell = document.querySelector(".notebook-cell.focused");

    if (!focusedCell) {
        return;
    }

    // Create Draw Cell
    const drawCell = new DrawCell();
    drawCell.insert(focusedCell);

    // Create Toolbar inside Draw Cell

    const toolbar = new Toolbar((tool) => {
        console.log("Selected tool:", tool);
    });

    toolbar.create(drawCell.toolbarContainer);

}

function addDrawButton() {
    if (document.querySelector("#toolbar-add-draw")) return;

    const textButton = document.querySelector("#toolbar-add-text");
    if (!textButton) {
        console.log("Text button not found");
        return;
    }

    const drawButton = textButton.cloneNode(true);
    drawButton.id = "toolbar-add-draw";
    drawButton.setAttribute("command", "add-draw");

    let replaced = false;
    drawButton.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
            if (!replaced) {
                node.textContent = "Draw";
                replaced = true;
            } else {
                node.textContent = ""; // clear any stray non-empty duplicates
            }
        }
    });
    drawButton.addEventListener("click", openDrawCell);
    textButton.insertAdjacentElement("afterend", drawButton);
    console.log("Draw button added");
}

window.addEventListener("load", () => {
    setTimeout(addDrawButton, 2000);
});
