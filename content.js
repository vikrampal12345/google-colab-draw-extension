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

const CODE_BUTTON_ID = "toolbar-add-code";
const TEXT_BUTTON_ID = "toolbar-add-text";

// Create only one DrawCell instance
// let drawCell = null;

// function openDrawCell() {

//     console.log("Draw button clicked");

//     const focusedCell = document.querySelector(".notebook-cell.focused");

//     if (!focusedCell) {
//         return;
//     }

//     // Create the DrawCell only once
//     // if (!drawCell) {
//     //     drawCell = new DrawCell();
//     // }

//     // drawCell.insert(focusedCell);

    

//         const drawCell = new DrawCell();

//         drawCell.insert(focusedCell);
    
// }

function openDrawCell() {

    // First check if one of our Draw Cells is selected
    const selectedDrawCell = document.querySelector(".draw-cell.selected");

    if (selectedDrawCell) {

        const drawCell = new DrawCell();

        drawCell.insert(selectedDrawCell);

        return;
    }

    // Otherwise use Colab's currently focused native cell
    const focusedCell = document.querySelector(".notebook-cell.focused");

    if (!focusedCell) {
        return;
    }

    const drawCell = new DrawCell();

    drawCell.insert(focusedCell);
}

function setupCellSelection() {

    document.addEventListener("click", (event) => {

        // Check if the click happened inside a Draw Cell
        const clickedDrawCell = event.target.closest(".draw-cell");

        if (clickedDrawCell) {
            return;
        }

        // Check if the click happened inside a native Colab cell
        const clickedColabCell = event.target.closest(".notebook-cell");

        if (clickedColabCell) {

            document
                .querySelectorAll(".draw-cell.selected")
                .forEach((drawCell) => {

                    drawCell.classList.remove("selected");
                    drawCell.style.border = "1px solid #ccc";

                });

            console.log("Native Colab Cell Selected");
        }

    });

}

function moveNewColabCellAfterDraw(selectedDrawCell, cellsBefore, scrollX, scrollY) {

    const observer = new MutationObserver(() => {

        const cellsAfter = [
            ...document.querySelectorAll(".notebook-cell")
        ];

        // Find a notebook cell that did not exist before the click
        const newCell = cellsAfter.find((cell) => {
            return !cellsBefore.has(cell);
        });

        if (!newCell) {
            return;
        }

        console.log("New Colab Cell Found", newCell);

        // Move the REAL Colab cell after our Draw Cell
        selectedDrawCell.insertAdjacentElement(
            "afterend",
            newCell
        );

        // Keep the page at the same position
        window.scrollTo(scrollX, scrollY);

        observer.disconnect();

        console.log("New Colab Cell moved after Draw Cell");
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    return observer;
}

function setupNativeCellInsertion() {

    document.addEventListener("click", (event) => {

        const codeButton =
            event.target.closest("#toolbar-add-code");

        const textButton = 
            event.target.closest("#toolbar-add-text");

        
        if (codeButton) {
            console.log("CODE BUTTON DETECTED", codeButton);
        }

        if (textButton) {
            console.log("TEXT BUTTON DETECTED", textButton);
        }    

        if (!codeButton && !textButton) {
            return;
        }

        const selectedDrawCell =
            document.querySelector(".draw-cell.selected");

        if (!selectedDrawCell) {
            return;
        }
        // save current position
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;

        console.log(
            codeButton
                ? "Code requested after Draw Cell"
                : "Text requested after Draw Cell"
        );

        // Remember all native cells BEFORE Colab creates one
        const cellsBefore = new Set(
            document.querySelectorAll(".notebook-cell")
        );

        // Start watching for the cell Colab creates
        moveNewColabCellAfterDraw(
            selectedDrawCell,
            cellsBefore, 
            scrollX,
            scrollY
        );

    }, true);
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

// window.addEventListener("load", () => {
//     setTimeout(addDrawButton, 2000);
// });

window.addEventListener("load", () => {

    setupCellSelection();

    setupNativeCellInsertion();

    setTimeout(addDrawButton, 2000);

});