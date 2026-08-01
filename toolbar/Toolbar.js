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

  create(parentElement) {
    // Prevent duplicate toolbar
    const existing = document.getElementById("colab-draw-toolbar");
    if (existing) existing.remove();

    const toolbar = document.createElement("div");
    toolbar.id = "colab-draw-toolbar";

    Object.assign(toolbar.style, {
    display: "flex",
    flexDirection: "row",
    gap: "8px",
    padding: "8px",
    background: "#f5f5f5",
    borderBottom: "1px solid #ddd",
    width: "100%",
    boxSizing: "border-box",
    alignItems: "center",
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

    parentElement.appendChild(toolbar);
  }

  destroy() {
    const toolbar = document.getElementById("colab-draw-toolbar");
    if (toolbar) {
      toolbar.remove();
    }
  }
}