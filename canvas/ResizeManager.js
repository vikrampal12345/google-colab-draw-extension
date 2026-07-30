/**
 * ============================================================================
 * RESIZE MANAGER
 * ============================================================================
 *
 * Responsibility:
 * - Resizes the Draw Cell.
 * - Resizes the Canvas.
 * - Handles mouse and pointer resize events.
 *
 * Owner:
 * Vikram
 * ============================================================================
 */

// canvas/ResizeManager.js


export class ResizeManager {

    constructor() {
        this.isResizing = false;
        this.startY = 0;
        this.startHeight = 0;
    }

    attach(cell, handle) {

        console.log("Resize Manager Attached");

        handle.addEventListener("mousedown", (event) => {


            console.log("Mouse Down");
            event.preventDefault();
            this.isResizing = true;

            this.startY = event.clientY;

            this.startHeight = cell.offsetHeight;
            document.body.style.cursor = "ns-resize";

            console.log("Resize Started");
        });

        document.addEventListener("mousemove", (event) => {

            if (!this.isResizing) {
                return;
            }

            const deltaY = event.clientY - this.startY;

            const MIN_HEIGHT = 150;

            const newHeight = this.startHeight + deltaY;

            if (newHeight >= MIN_HEIGHT) {
                cell.style.height = newHeight + "px";
            }

        });


        document.addEventListener("mouseup", () => {

            this.isResizing = false;
            document.body.style.cursor = "";

            console.log("Resize Finished");

        });

    }

}