# PDF Conversion — Status & Next Steps

## Current State

- **ch01–ch07** — Fully converted (76 pages, sequential numbering 1–113). Diagrams are ` ```mermaid ` directly in the markdown. PDFs verified at `deepseek pdf/`.
- **ch08–ch27** — Not yet converted.

## Project Layout

```
D:\RevOps Book\
├── Deepseek\              # Master markdown (EDIT HERE)
├── Deepseek-pdf\          # PDF copy (same content, mermaid blocks edited per matrix)
├── deepseek pdf\          # Generated PDFs + debug HTML
├── pdf-build\             # Conversion tooling
│   ├── convert.js         # Build pipeline (marked → puppeteer → PDF)
│   ├── mermaidify.js      # Decision matrix + layout engine (reference)
│   ├── preflight.js       # Scanner
│   ├── diagram-config.json # Per-block config overrides
│   └── node_modules/
└── roadmap\
    ├── roadmap.md         # Full project roadmap
    ├── readme.md          # ← you are here
    ├── learnings.md       # All bugs, fixes, constraints discovered
    ├── styling.md         # PDF styling spec (7×10in, fonts, colors)
    ├── chart_styling.md   # Smart layout decision matrix docs
    └── checklist.md       # PDF pre-flight checklist (6 categories)
```

## How to Convert a Chapter

### 1. Copy from Deepseek/ → Deepseek-pdf/
```powershell
Copy-Item "Deepseek\chXX-*.md" "Deepseek-pdf\chXX-*.md"
```

### 2. Run decision matrix on diagrams
```bash
node -e "import{autoconfigure}from'./mermaidify.js'; console.log(autoconfigure('...'))"
```
For each ` ```mermaid ` block, analyze the d2-equivalent graph to determine:
- Layout (flowchart TD/LR, block-beta)
- Columns (snake wrapping for long chains)
- Subgraph orientation

### 3. Edit ` ```mermaid ` blocks in Deepseek-pdf/ per matrix results
Apply the recommended layout parameters. Override in `diagram-config.json` if matrix picks wrong.

### 4. Build PDF
```bash
node pdf-build\convert.js "Deepseek-pdf\chXX-*.md" "deepseek pdf\chXX-*.pdf"
```

### 5. Verify layout
Open the PDF — check all diagrams fit the page width (5.5in), no clipping, readable fonts.

## Known Constraints

| Issue | Solution |
|-------|----------|
| Mermaid LR with 3+ subgraphs may overflow 5.5in | Switch to TD, or add `height: auto` to SVG CSS (already set) |
| Long unlabeled chains waste vertical space | Use block-beta with columns: 3–5 |
| Labeled chains need single-column for legibility | flowchart TD, columns: 1 |
| Chains with feedback loops need single-column | flowchart TD so the back-arrow reads vertically |
| Complex subgraph diagrams (cross-edges) need LR | flowchart LR with subgraphs, inner direction TD |
| Stretched/aspect-ratio broken mermaid SVGs | Fixed by `height: auto` on `.mermaid svg` CSS |
| Page break before Assessment creates blank last page | Removed Assessment page break; sections flow naturally |
| Tall flowcharts (9+ nodes) orphan heading on previous page | Compact spacing: `nodeSpacing:12, rankSpacing:12, padding:4` |
| Trailing `---` creates empty `<hr>` on last page | Strip trailing `---` before markdown parse |

## Pipeline Architecture (convert.js)

```
Input .md
  → Pre-process: strip trailing ---, check for Assessment section
  → marked.parse() with custom renderer
    → ```mermaid blocks → <div class="mermaid">...</div>
    → ```code blocks → syntax-highlighted via highlight.js
  → Post-process: wrap h4+mermaid in page-break-inside:avoid
  → Wrap in HTML with CSS (Georgia body, Segoe UI headings, 7×10in)
  → puppeteer (Chrome) renders HTML → PDF with mermaid inline rendering
```

Mermaid renders natively in the browser (CDN mermaid.min.js). Flowchart spacing: `nodeSpacing:12, rankSpacing:12, padding:4` to prevent 9+ node diagrams from orphan-ing headings.

## Pending Items

- Convert remaining chapters ch08–ch27
- For each chapter: build PDF, verify layout
- Merge into final book PDF with sequential page numbers (use `--page-start N`)

### Build command

```bash
node pdf-build\convert.js "Deepseek-pdf\chXX-x.md" "deepseek pdf\chXX-x.pdf" --page-start <N>
```

Where `N` = cumulative page count of all previous chapters + 1.
