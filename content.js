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