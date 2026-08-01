/**
 * ============================================================================
 * TOOLBAR
 * ============================================================================
 *
 * Responsibility:
 * - Creates the toolbar UI.
 * - Displays available drawing tools.
 *
 * This file MUST NOT contain drawing logic.
 *
 * Owner:
 * Friend
 * ============================================================================
 */

// toolbar/Toolbar.js


// toolbar.js

export class Toolbar {
  constructor(onToolChange) {
    this.onToolChange = onToolChange;
    this.selectedTool = "pen";
  }

  create() {
    // Prevent duplicate toolbar
    const existing = document.getElementById("colab-draw-toolbar");
    if (existing) existing.remove();

    const toolbar = document.createElement("div");
    toolbar.id = "colab-draw-toolbar";

    Object.assign(toolbar.style, {
      position: "fixed",
      top: "80px",
      right: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      padding: "10px",
      background: "#ffffff",
      border: "1px solid #ccc",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
      zIndex: "999999",
      fontFamily: "Arial, sans-serif",
    });

    const title = document.createElement("div");
    title.textContent = "Drawing Tools";
    title.style.fontWeight = "bold";
    title.style.marginBottom = "8px";

    toolbar.appendChild(title);

    const tools = [
      { id: "pen", label: "✏️ Pen" },
      { id: "eraser", label: "🩹 Eraser" },
      { id: "rectangle", label: "▭ Rectangle" },
      { id: "circle", label: "◯ Circle" },
      { id: "line", label: "／ Line" },
      { id: "text", label: "T Text" }
    ];

    tools.forEach(tool => {
      const btn = document.createElement("button");
      btn.textContent = tool.label;
      btn.dataset.tool = tool.id;

      Object.assign(btn.style, {
        padding: "8px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        background: tool.id === this.selectedTool ? "#1976d2" : "#f5f5f5",
        color: tool.id === this.selectedTool ? "#fff" : "#000",
        cursor: "pointer",
      });

      btn.addEventListener("click", () => {
        this.selectedTool = tool.id;

        toolbar.querySelectorAll("button").forEach(button => {
          button.style.background = "#f5f5f5";
          button.style.color = "#000";
        });

        btn.style.background = "#1976d2";
        btn.style.color = "#fff";

        if (this.onToolChange) {
          this.onToolChange(tool.id);
        }
      });

      toolbar.appendChild(btn);
    });

    document.body.appendChild(toolbar);
  }

  destroy() {
    const toolbar = document.getElementById("colab-draw-toolbar");
    if (toolbar) {
      toolbar.remove();
    }
  }
}