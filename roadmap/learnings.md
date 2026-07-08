# PDF Build — Learnings & Reference

## Overview

This project converts 27 markdown chapter files to a print-ready PDF. The pipeline lives in `pdf-build/convert.js`. This document captures all challenges, fixes, and open items encountered during development.

---

## Pipeline Architecture

```
chapter.md → convert.js → HTML (inline SVGs + CSS) → Puppeteer → PDF
```

### Dependencies

- **marked** — markdown → HTML
- **highlight.js** — syntax highlighting in code blocks
- **puppeteer-core** — renders HTML to PDF via local Chrome/Chromium
- **d2 CLI** (`pdf-build/bin/d2.exe`) — compiles ` ```d2 ` blocks to SVGs

### How convert.js works

1. Read chapter markdown file
2. Extract all ` ```d2 ` code blocks, replace with HTML comment placeholders (`<!--D2_BLOCK_0-->`)
3. Compile each d2 block to SVG via `execSync("d2 --pad 0 --scale 1 input output.svg")`
4. Parse placeholder-ridden markdown with `marked.parse()` (placeholders are invisible to marked)
5. Replace each placeholder with the compiled SVG HTML
6. Inject into full HTML page with CSS styling
7. Launch headless Chrome, set content, wait for render, generate PDF

---

## Challenges & Fixes

### 1. Assessment Section Reordering

**Problem:** Originally Assessment was section 6 (before Executive View and RevOps View). Needed to move it to section 8 (after both).

**Fix:** PowerShell script to renumber heading levels across all 27 files.

**Formats:**
- ch01–ch22: `### N.` format → renumber from 6→8
- ch23–ch26: `## Y.N` format → renumber from Y.6→Y.8
- ch27: `### N.` with "Exercises" label → renumber from 6→8

### 2. Setext Heading Bug (ch19)

**Problem:** A `---` divider directly following text with no blank line caused markdown parsers to interpret it as `<h2>` (setext heading).

**Fix:** Inserted blank line before `---` in ch19. All other 26 chapters were already correct.

### 3. MCQ Options Rendering as One Line (all chapters)

**Problem:** Knowledge Check MCQs had `a)/b)/c)/d)` options without `- ` prefix. Markdown treated them as one paragraph instead of a nested list.

**Fix:** Added `- ` prefix before each option: `   a)` → `   - a)`. Applied via PowerShell to all 27 files.

### 4. Long Lines in Assessment Prose

**Problem:** Knowledge Check questions and exercise descriptions had lines up to 361 characters, which would soft-wrap awkwardly in PDF.

**Fix:** PowerShell script to break lines >100 chars at sentence boundaries across all 27 files.

### 5. ch27 8-Column Funnel Table

**Problem:** A markdown table with 8 columns would not fit on a standard page width.

**Fix:** Transposed the table (swapped rows with columns) to 4 columns.

### 6. Markdown to PDF — Choosing the Tool

**Attempted:**
- Pandoc + LaTeX — not installed, LaTeX is heavy (~4GB)
- wkhtmltopdf — not installed
- **Chosen: Node.js pipeline** with marked + puppeteer-core + highlight.js + d2

### 7. Mermaid Diagrams — Quality Issues

**Problem:** Mermaid rendered inconsistently in the browser-based pipeline:
- Font sizes varied between diagram types (flowchart LR vs TB, stateDiagram-v2, erDiagram)
- ER diagram with 8 entities spanned 2 pages (1090px tall at 528px width)
- State diagram used only 183px of 528px available width (550px tall)

**Attempted fixes (CSS/JS-only):**
- Viewport 840px → 528px (match content width)
- Comprehensive `themeVariables` for consistent fonts
- ER-specific config: `fontSize: 9`, `entityPadding: 8`
- `page-break-inside: avoid` on mermaid divs

**Result:** Still not acceptable. ER diagram remained >1000px tall.

### 8. Mermaid → d2 Migration

**Problem:** Mermaid's layout engine produces inconsistent output across diagram types, unsuitable for print.

**Resolution:** Replaced all ` ```mermaid ` blocks with ` ```d2 ` blocks directly in chapter markdown files.

**Benefits of d2:**
- Deterministic layout — diagrams render identically across renders
- SVG output is clean and self-contained
- `--pad 0` removes wasteful padding
- Compact ER diagrams (686×272 vs 528×1090 for the same 8 entities)
- Better aspect ratio control via layout options

**d2 CLI location:** `pdf-build/bin/d2.exe`

### 9. d2 SVG Corruption by markdown Parser

**Problem:** d2-compiled SVGs contain `<style>` tags with indented CSS. When these SVGs were embedded in the markdown before `marked.parse()`, the indented CSS lines were treated as code blocks, injecting `<pre><code>` tags that corrupted the output and broke page rendering.

**Fix:** Restructured pipeline to 4 steps:
1. Extract ` ```d2 ` blocks → replace with `<!--D2_BLOCK_N-->` placeholders
2. Compile d2 blocks to SVGs (store in array)
3. Parse markdown with `marked.parse()` (placeholders are invisible to marked)
4. Replace placeholders with compiled SVG strings

Now `marked` never sees the SVG content.

### 10. PDF Empty After Section 2. Process Maps

**Problem:** The SVG corruption from #9 broke page rendering — Puppeteer produced a 108KB PDF that appeared empty after the Process Maps section.

**Fix:** Same as #9. After the pipeline restructure, PDF returned to 469KB with all content intact.

### 11. Long-line Break Script (PowerShell)

**Pattern applied to all 27 files:**

```
powershell -NoProfile -File "D:\RevOps Book\pdf-build\linebreak.ps1"
```

Breaks any line >100 characters at the last sentence-ending punctuation before the limit, then continues the remainder on the next line indented by 2 spaces.

---

## d2 Usage Notes

### Syntax

````markdown
```d2
Revenue Lifecycle -> Engage: ""
Engage -> Convert: ""
Convert -> Onboard: ""
Onboard -> Expand: ""
Expand -> Renew: ""
Renew -> Advocate: ""
```
````

### Common options

- `--pad 0` — remove padding
- `--scale 1` — default scale
- `--layout dagre` — default directed graph layout
- `--theme 0` — neutral theme

### Font rendering

d2 uses SVG `<text>` elements. The convert.js CSS applies:
```css
.d2-svg {
  max-width: 5.5in;
  height: auto;
  display: block;
  margin: 12pt auto;
}
.d2-svg text {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
}
```

### Compiled SVG location

d2 compiles directly in-memory (no temp files). The SVG string is embedded inline in the HTML.

---

## File Layout

```
D:\RevOps Book\
├── deepseek\              # SOURCE OF TRUTH — markdown with ```mermaid (for humans/AI)
│   ├── ch01-introduction-to-revenue-operations.md
│   └── ...
├── deepseek-pdf\          # PDF CONVERSION COPY — same as deepseek\ but with ```d2
│   ├── ch01-introduction-to-revenue-operations.md
│   └── ...
├── deepseek pdf\          # Output PDFs
│   ├── ch01-introduction-to-revenue-operations.pdf
│   └── ch01-introduction-to-revenue-operations.html   # Debug HTML
├── pdf-build\             # Build pipeline
│   ├── convert.js         # Main script (input.md → output.pdf)
│   ├── bin\d2.exe         # d2 CLI binary
│   ├── package.json
│   └── node_modules\
├── roadmap\               # Planning docs
│   ├── roadmap.md
│   ├── styling.md
│   └── learnings.md       # This file
└── Qwen local model\      # Older copy of chapters (may be outdated)
```

---

## Next Steps (When Resuming)

### Immediate

1. **Verify ch01 PDF** — check all 5 d2 diagrams, typography, pagination, code blocks
2. **Fix any remaining issues** with ch01 before proceeding

### Batch Conversion (see also: Dual-Folder Setup above)

3. **Convert remaining mermaid→d2** in Deepseek-pdf\ for all 26 chapters (ch01 is already done)
4. **Batch convert all 27 chapters** to PDF using convert.js pointing at Deepseek-pdf\
   - Tables that don't fit page width
   - Code blocks with long lines
   - mermaid blocks we may have missed
   - d2 syntax errors in any chapter

### Polish

7. **Fine-tune d2 styling** — colors, font sizes, stroke widths to match the book design
8. **Add running headers/footers** — chapter titles in page headers
9. **Generate TOC** — table of contents page(s)
10. **Add bookmarks** — PDF bookmarks for navigation
