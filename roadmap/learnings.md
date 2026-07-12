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

**Fix (v1):** Reduced mermaid flowchart spacing globally in `convert.js` to `nodeSpacing:25, rankSpacing:25`. Territory Design Process dropped from 790px → 518px.

**Fix (v2, ch07):** Further reduced to `nodeSpacing:12, rankSpacing:12` when ch07's "Lead Lifecycle Flow" (23-node flowchart) and "Lead Scoring Decision Tree" still split across pages. This eliminated the last split-flowchart issues. All chapters now render cleanly.

### 17. Assessment Page Break Creates Blank Last Page

**Problem:** Every chapter's Assessment section was preceded by a page break (`<div class="page-break">` with `page-break-before: always`). This forced Assessment content onto a new page, causing a content alignment mismatch where the total content filled exactly N+1 pages and the last page was empty (regardless of the trailing `---`).

**Evidence:** Ch02 built without Assessment page break = 17 pages (last page 47KB content). Ch02 built with Assessment page break = 18 pages (page 18 empty, 15KB — just the `<hr>`).

**Fix:** Removed all instances of the Assessment page break from `convert.js`:
- Removed `--- → <!--PAGE_BREAK-->` replacement
- Removed `<!--PAGE_BREAK--> → <div class="page-break">` post-parse swap
- Removed `.page-break { page-break-before: always; }` CSS
- Kept trailing `---` strip and visible `<hr>` restore

**Result:** Freed 4 pages across ch02–ch05 (80→76). All chapters' last pages have 57-68KB of real content.

### 18. Sequential Page Numbering Across Chapters

**Problem:** Each chapter built independently started at page 1. Merging them produced non-sequential page numbers.

**Fix:** Added `--page-start <N>` CLI option to `convert.js` (uses existing `pdf-lib` page numbering). Build each chapter with the cumulative total:

```bash
node pdf-build\convert.js "Deepseek-pdf\ch01-intro.md" "deepseek pdf\ch01.pdf" --page-start 1
node pdf-build\convert.js "Deepseek-pdf\ch02-models.md" "deepseek pdf\ch02.pdf" --page-start 14
```

### 19. Build + Merge Script

Created `pdf-build/build-ch01-05.js` which builds all chapters sequentially and merges them into a single PDF:

| Ch | Pages | Numbers |
|----|-------|---------|
| ch01 | 13 | 1–13 |
| ch02 | 17 | 14–30 |
| ch03 | 16 | 31–46 |
| ch04 | 15 | 47–61 |
| ch05 | 15 | 62–76 |
| ch06 | 14 | 77–90 |
| ch07 | 22 | 91–112 |

**Usage for future chapters:**
```bash
node pdf-build\convert.js "Deepseek-pdf\chXX-x.md" "deepseek pdf\chXX-x.pdf" --page-start <N>
```
Where `N` = cumulative pages of all previous chapters + 1.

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
│   ├── convert.js         # Main script (marked → puppeteer → PDF, --page-start support)
│   ├── mermaidify.js      # Decision matrix + snake/block-beta generators
│   ├── build-ch01-05.js   # Sequential build + merge script
│   └── ...
├── roadmap\               # Planning docs
│   └── learnings.md       # This file
└── ...
```

---

## Next Steps

1. Convert ch08–ch27: build PDF, verify layout
2. Watch for edge cases that need new decision matrix rules or spacing adjustments
3. Consider adding width estimation heuristic to avoid LR overflow
4. Build and merge all chapters into final book PDF
