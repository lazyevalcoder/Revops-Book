# PDF Build — Learnings & Reference

## Overview

This project converts 27 markdown chapter files to a print-ready PDF. The pipeline lives in `pdf-build/convert.js`. This document captures all challenges, fixes, and open items.

---

## Pipeline Architecture

```
chapter.md → convert.js → HTML (mermaid CDN + CSS) → Puppeteer → PDF
```

### Dependencies

- **marked** — markdown → HTML
- **highlight.js** — syntax highlighting in code blocks
- **puppeteer-core** — renders HTML to PDF via local Chrome/Chromium
- **mermaid CDN** — renders ` ```mermaid ` blocks natively in the browser

### How convert.js works

1. Read chapter markdown file
2. Parse with `marked.parse()` using custom renderer:
   - ` ```mermaid ` blocks → `<div class="mermaid">...</div>` (mermaid auto-renders)
   - ` ```text ` blocks → checked for ASCII trees → converted to mermaid via `textTreeToMermaid()`
   - Other code blocks → syntax-highlighted via highlight.js
3. Inject into full HTML page with CSS styling + mermaid CDN
4. Launch headless Chrome, set viewport to 528×900, generate PDF

---

## Challenges & Fixes

### 1–7. (Historical — Assessment reordering, Setext headings, MCQs, Long lines, 8-col tables, Tool choice, Mermaid quality issues)

Resolved in earlier sessions. See git history for details.

### 8. Mermaid → d2 → Mermaid Complete Circle

**Problem:** Original mermaid rendering was inconsistent (see #7). Migrated all blocks to d2 for deterministic SVG output. Later, d2 was abandoned because:
- The `d2` CLI required a binary dependency
- d2 chain splitting was manual and error-prone
- The decision matrix + snake layout in mermaid produced better results

**Resolution:** All ` ```d2 ` blocks converted back to ` ```mermaid ` with explicit layout parameters chosen by the `mermaidify.js` decision matrix. The pipeline now passes mermaid blocks directly through to the browser.

### 9. SVG/markdown Pipeline Order

**Problem (d2 era):** Embedding SVGs in markdown before `marked.parse()` caused indented CSS in SVGs to be treated as code blocks, injecting `<pre><code>` tags.

**Fix (d2 era):** Used placeholder extraction pattern: extract blocks → replace with `<!--D2_BLOCK_N-->` → parse → replace back. No longer relevant since we no longer use d2.

### 10. Mermaid SVG Squished Aspect Ratio

**Problem:** Mermaid renders SVGs with fixed `width` attributes. CSS `max-width: 5.5in` constrained the width but not the height, causing stretched/squished diagrams.

**Fix:** Added `height: auto` to `.mermaid svg { max-width: 5.5in !important; height: auto; }` — preserves aspect ratio when constrained.

### 11. block-beta Chains — Spacing with `space` Tokens

**Problem:** block-beta with `columns: 3` packed nodes too tightly for chains like `Lead → MQL → SAL → SQL → Opportunity`.

**Fix:** Changed to `columns: 5` and used `space` tokens to spread nodes across positions 0, 2, 4 of the grid:
```
Lead["Lead"] space MQL["MQL"] space SAL["SAL"]
space space space space space
Opportunity["Opportunity"] space SQL["SQL"]
```
This creates a zigzag layout: top-left → center → right → bottom-center → bottom-left.

### 12. Feedback Loops in Chains

**Problem:** The decision matrix assigned `columns: 4` (snake) to the Lifecycle Chain (7 nodes, `Renew → Attract: loop`), but the backward feedback edge looked wrong spanning multiple rows.

**Fix:** Updated `mermaidify.js:makeDecision()` — when `isPureChain && hasFeedback`, force `columns: 1` so the back-arrow reads as a single vertical return path.

### 13. Subgraph LR Diagrams Overflowing Page Width

**Problem:** `flowchart LR` with 3+ subgraphs (e.g., Departmental Coverage: Marketing, Sales, CS) can exceed the 528px / 5.5in content width, causing squished rendering.

**Fix (partial):** `height: auto` CSS prevents squishing, but if the natural diagram width exceeds ~530px, the SVG will still be constrained. Options:
- Switch to `flowchart TD` if subgraph count ≤ 3
- Keep LR only if total estimated width ≤ 500px
- The decision matrix currently selects LR when `crossEdges >= 2 && subgraphCount <= 4 && nodeCount <= 20` — may need a width heuristic

### 14. Mermaid 11 Font Size Consistency

**Problem:** Different mermaid diagram types (flowchart, stateDiagram, erDiagram) use different default font sizes, causing visual inconsistency.

**Fix:** Set `fontSize: '11px'` in `themeVariables` across all diagram types via `mermaid.initialize({ themeVariables: { fontSize: '11px' } })`.

### 15. Raw HTML Page-Break Div Breaks Markdown Parsing

**Problem:** Line 336 in convert.js injected `<div class="page-break"></div>` directly into markdown before `marked.parse()`. Marked treats raw HTML as a block-level element and stops parsing subsequent markdown — `### 5. Case Studies` rendered literally in the HTML output instead of as `<h3>`.

**Fix:** Changed to `<!--PAGE_BREAK-->` (HTML comment placeholder, invisible to marked). After `marked.parse()`, swap the placeholders: `bodyHtml.replace(/<!--PAGE_BREAK-->\n*/g, '<div class="page-break"></div>')`. Now `###` headings are properly parsed as `<h3>` and page breaks remain.

### 16. Heading Orphaned by Tall Flowchart

**Problem:** In ch05, `h4 "Territory Design Process"` appeared alone at the bottom of page 6 while the flowchart started on page 7. The diagram rendered at 790px — taller than the page content area (~801px). `page-break-inside: avoid` cannot prevent splitting when the content exceeds one full page.

**Fix:** Reduced mermaid flowchart spacing globally in `convert.js`:
```js
flowchart: { useMaxWidth: false, htmlLabels: true, padding: 4, nodeSpacing: 25, rankSpacing: 25 }
```
Result: Territory Design Process dropped from 790px → 518px, fitting with its heading on one page. All other ch05 diagrams also fit (max was 748px for Account Assignment Logic, which fits at ~778px with heading).

---

## Decision Matrix Usage

The `mermaidify.js` module exports:
- `analyzeBlock(d2Source)` — graph analysis (node count, edges, labels, subgraphs, feedback loops)
- `makeDecision(analysis)` — recommends layout, orientation, columns, warnings
- `autoconfigure(d2Source)` — convenience wrapper for both

Use to determine optimal layout per block before editing markdown.

---

## File Layout

```
D:\RevOps Book\
├── Deepseek\              # SOURCE OF TRUTH — edit markdown here
├── Deepseek-pdf\          # PDF copy — edit mermaid blocks here per matrix results
├── deepseek pdf\          # Output PDFs + debug HTML
├── pdf-build\             # Build pipeline
│   ├── convert.js         # Main script
│   ├── mermaidify.js      # Decision matrix + snake/block-beta generators
│   └── ...
├── roadmap\               # Planning docs
│   └── learnings.md       # This file
└── ...
```

---

## Next Steps

1. Convert ch06–ch27: copy, run matrix, edit mermaid blocks, build, verify
2. Watch for edge cases that need new decision matrix rules
3. Consider adding width estimation heuristic to avoid LR overflow
4. If heading orphan issues reappear, verify diagram height first (measure-svg.js template in git history)
