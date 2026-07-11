# PDF Conversion — Status & Next Steps

## Current State

- **ch01** — Fully converted to d2, PDF verified at `deepseek pdf/ch01-introduction-to-revenue-operations.pdf`
- **ch02–ch27** — Not yet converted. All still use ` ```mermaid ` blocks in `Deepseek-pdf/`

## Project Layout

```
D:\RevOps Book\
├── Deepseek\            # Master markdown (```mermaid for humans/AI, DO NOT EDIT)
├── Deepseek-pdf\        # PDF copy (```d2          for the build pipeline)
├── deepseek pdf\        # Generated PDFs go here
├── pdf-build\           # Conversion tooling
│   ├── convert.js       # Build pipeline (d2 compile → marked → puppeteer → PDF)
│   ├── preflight.js     # Scanner: run before converting any chapter
│   ├── inspect-layout.js # Verify rendered diagram dimensions
│   ├── bin\d2.exe       # d2 CLI v0.7.1 (add to PATH before batch runs)
│   └── (temp files)
└── roadmap\
    ├── roadmap.md       # Full project roadmap
    ├── readme.md        # ← you are here
    ├── learnings.md     # All bugs, fixes, constraints discovered
    ├── styling.md       # PDF styling spec (7×10in, fonts, colors)
    └── checklist.md     # PDF pre-flight checklist (6 categories)
```

## How to Convert a Chapter

### 1. Pre-flight check
```bash
node pdf-build\preflight.js
```
Should pass clean before converting any file.

### 2. Copy from Deepseek/ → Deepseek-pdf/
```powershell
Copy-Item "Deepseek\chXX-*.md" "Deepseek-pdf\chXX-*.md"
```

### 3. Replace ```mermaid with ```d2
For each mermaid block, convert the syntax:
- **Flowcharts**: keep `direction: right`, split chains >5 nodes into ≤5 per block
- **ER diagrams**: keep as-is (d2's ER is very compact)
- **State diagrams**: keep as-is
- **Long chains** (>5 nodes in one chain): split into multiple d2 blocks with the last node repeated as the entry point of the next block

### 4. Build PDF
```bash
node pdf-build\convert.js "Deepseek-pdf\chXX-*.md" "deepseek pdf\chXX-*.pdf"
```

### 5. Verify layout
```bash
node pdf-build\inspect-layout.js
```
Check that all diagrams fit within one page (height < ~700px) and fonts are readable.

### 6. Run pre-flight again
```bash
node pdf-build\preflight.js
```
Confirm zero errors before moving to the next chapter.

## Known Constraints

| Issue | Solution |
|-------|----------|
| d2 chain >5 nodes → tiny font | Split into 2+ d2 blocks |
| d2 ELK can't multi-row linear chains | Must manually split the chain |
| Containers add padding (widen viewBox) | Don't use containers for linear chains |
| SVG inside marked → escaped/corrupted | Use placeholder pipeline (already handled in convert.js) |
| Setext headings (`---` after text) | Insert blank line (preflight catches this) |

## Pipeline Architecture (convert.js)

```
Input .md
  → Extract ```d2 blocks → HTML comment placeholders
  → Compile each d2 block → SVG (via d2.exe --layout elk --pad 5 --theme 0)
  → marked.parse() on remaining markdown (placeholders invisible to parser)
  → Replace placeholders with SVGs
  → Wrap in HTML with CSS (Georgia body, Segoe UI headings, 7×10in)
  → puppeteer (Chrome) renders HTML → PDF
```

## Pending Items

- **ASCII trees for decision trees** — Wherever there's an if-else nested decision tree (flowchart TD), replace with ` ```text` ASCII tree instead of d2. Must fit on a single page (no overflow).

## Next Session

1. Pick up with ch02 conversion
2. Batch or chapter-by-chapter — whichever you prefer
3. Revisit ch01 D1 (7-node Revenue Lifecycle chain) if the font is too small
