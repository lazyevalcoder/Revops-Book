# RevOps Book — Styling Framework for PDF

## Overview

This document defines the visual style for the printed book. The book is a professional technical text targeting RevOps practitioners, analysts, and managers. The styling should convey authority, clarity, and modern professionalism.

---

## 1. Page Layout

| Property | Value | Rationale |
|----------|-------|-----------|
| **Trim size** | 7" × 10" | Standard for business/technical books; extra width helps with tables and code blocks |
| **Text block** | 5.25" wide × 8" tall | ~70 body chars or ~80 monospace chars per line |
| **Inner margin** | 0.75" | Allows for binding (perfect binding) |
| **Outer margin** | 0.6" | Clean outer edge |
| **Top margin** | 0.75" | Room for running header |
| **Bottom margin** | 0.75" | Room for page number |
| **Column** | Single column | Technical book with tables and code blocks works best single-column |

### Headers and Footers

- **Running header**: Part name on verso (left page), Chapter title on recto (right page) — 9pt small caps or italic, centered
- **Page numbers**: Bottom outer corner, 9pt
- **Chapter opener pages**: No running header (per convention); page number bottom center

---

## 2. Typography

### Font Stack

| Element | Typeface | Size / Leading | Weight | Notes |
|---------|----------|:--------------:|:------:|-------|
| Body text | Serif (Minion Pro or Utopia) | 10.5 / 14.5pt | Regular | Classic book readability |
| H1 (Part) | Sans-serif (Myriad Pro or Proxima Nova) | 16pt | Bold | Modern contrast to body |
| H2 (Chapter) | Sans-serif | 14pt | Bold | |
| H3 (Section) | Sans-serif | 11pt | Bold | |
| H4 (Exercise) | Sans-serif small caps | 10pt | Semibold | |
| H5+ | Sans-serif | 9.5pt | Bold | |
| Code blocks | Monospace (Inconsolata or Source Code Pro) | 8.5 / 12pt | Regular | |
| Tables | Sans-serif | 8.5 / 11pt | Regular | Smaller for fitting data |
| Figure captions | Serif italic | 9pt | Italic | |
| Blockquotes | Serif italic | 10.5 / 13pt | Italic | Executive quotes |

### Why Serif + Sans-Serif Pairing

- **Serif body** (Minion Pro): Proven readability for long-form reading. The humanist shapes reduce eye strain across 300+ pages.
- **Sans-serif headings** (Myriad Pro): Gives a clean, modern, business-oriented feel. Visual contrast signals hierarchy without relying only on size.
- **Monospace code** (Inconsolata): Designed specifically for source code; clear distinction between `1`/`l`/`I` and `O`/`0`.

### Fallback Options

If licensed fonts are not available:
- Body: EB Garamond (open source), Charter, or Georgia
- Headings: Inter, Source Sans Pro, or Open Sans
- Code: JetBrains Mono, Fira Code, or Source Code Pro (all open source)

---

## 3. Color Palette

### Digital PDF (color)

| Role | Color | Hex | Usage |
|------|-------|:----:|-------|
| Primary | Dark navy | `#1B2A4A` | Headings, table headers, accent rules |
| Secondary | Warm orange | `#E67E22` | Executive View callout, exercise accents |
| Code bg | Light gray | `#F5F5F5` | Code block backgrounds |
| Case Study bg | Light blue | `#F0F4F8` | Case study section background |
| Executive View bg | Light warm | `#FFF8F0` | Executive View section background |
| RevOps View bg | Light cool | `#F4F6F9` | RevOps View section background |
| Table stripe | Light gray | `#F8F8F8` | Alternating table rows |

### Print (grayscale)

All backgrounds become percentage tints of black:
| Role | Black % |
|------|:-------:|
| Code block bg | 10% |
| Case Study bg | 7% |
| Executive View bg | 5% |
| RevOps View bg | 5% |
| Table header | 70% (white text) |
| Table stripe | 5% |
| Rules/borders | 60% |

---

## 4. Chapter Architecture

### Part Opener Page (new — does not currently exist)

Each part needs an opening page:

```
[Full page, no running header]

                            PART TWO
                    Revenue Organization Design

    ─────────────────────────────────────────────────
    
    Chapter 4: Go-to-Market Architecture
    Chapter 5: Territory and Segmentation Design
    Chapter 6: Revenue Planning
```

- Part number: 18pt small caps, centered
- Part title: 22pt bold, centered
- Chapter list: 12pt, centered, with thin rules above and below
- Verso: blank or part illustration (if available)

### Chapter Opener

Each chapter opens on a recto (right-hand) page:

```
    ┌──────────────────────────────────────────┐
    │                                          │
    │                                          │
    │              (1/3 down page)             │
    │                                          │
    │            CHAPTER FIVE                  │    ← 12pt small caps, sans-serif, navy
    │                                          │
    │    Territory and Segmentation            │    ← 18pt bold, sans-serif, navy
    │    Design                                │
    │                                          │
    │    ───────────────────────────────       │    ← thin rule, navy
    │                                          │
    │    ┌────────────────────────────────┐    │
    │    │  Key Outcomes:                 │    │    ← 10pt, white text on navy bg
    │    │  • Define territory alignment  │    │         rounded corners
    │    │  • Build segmentation models   │    │
    │    │  • Design coverage strategy    │    │
    │    └────────────────────────────────┘    │
    │                                          │
    └──────────────────────────────────────────┘
```

### Section Start

Each of the 8 sections begins with:

```
    ─── thin rule (60% black) ───

    1.  Concepts                               ← 11pt bold sans-serif, navy

    [body text follows immediately]
```

The `---` horizontal rules in the markdown are replaced with styled section separators (thin rule + generous white space above).

---

## 5. Special Section Treatments

### Key Outcomes Box (appears in every chapter opener)

- Rounded rectangle with dark navy background
- White text, 10pt
- Icon placeholder (bullet or checkmark)
- 3-5 outcomes per chapter

### Case Studies (Section 5)

```
    ┌────────────────────────────────────────┐
    │  CASE STUDY 5.1                        │  ← 10pt bold small caps, navy label
    │                                        │
    │  Background                            │  ← bold
    │  [paragraph text...]                   │
    │                                        │
    │  The Problem                           │  ← bold
    │  [paragraph text...]                   │
    │                                        │
    │  The Intervention                      │  ← bold
    │  [paragraph text...]                   │
    │                                        │
    │  Result                                │  ← bold
    │  [paragraph text...]                   │
    │                                        │
    │  Key Takeaway: [text]                  │  ← italic
    └────────────────────────────────────────┘
```

- Light blue/gray background (7% black in print)
- Thin navy left border or full box
- The internal template (`**Background**`, `**The Problem**`, `**The Intervention**`, `**Result**`) is consistent — make it visually so too

### Executive View (Section 7)

- Light warm background (5% black)
- Opens with **executive quote** in larger italic (12pt)
- The rhetorical question sub-headings in bold
- Ends with a bulleted **executive mandate** list in bold

### RevOps View (Section 8)

- Light cool background (5% black)
- Opens with "FOR THE OPERATOR" label in small caps
- Implementation phase sub-sections with bold phase labels
- Configuration tables (Component | Configuration)
- Operating rhythm tables (Frequency | Activity | Deliverable)
- Ends with actionable summary

### Exercises (Section 6)

```
    ┌────────────────────────────────────────┐
    │  Exercise 5.1: Design a Territory      │  ← 10pt bold sans-serif
    │  Alignment Model                       │
    │                                        │
    │  [Scenario paragraph...]               │
    │                                        │
    │  1. Define three territory segments    │
    │  2. Calculate quota allocation         │
    │  3. Create a coverage plan             │
    └────────────────────────────────────────┘
```

- Exercise number in bold — `####` in markdown
- Numbered list for requirements
- Scenario paragraph in body font
- Optional data tables within exercises keep the same table style

---

## 6. Code Block Styling

```
  ┌─ Line 1 ── SELECT  ───────────────────────┐  ← 10% black bg
  │       2   FROM fact_pipeline              │     left border in navy
  │       3   WHERE closed_won_flag = TRUE    │     8.5pt monospace
  │       4   GROUP BY owner_id               │     12pt leading
  └───────────────────────────────────────────┘
```

| Element | Style |
|---------|-------|
| Background | 10% black (`#F5F5F5`) |
| Left border | 2pt navy (`#1B2A4A`) |
| Font | 8.5pt monospace, 12pt leading |
| Max width | 80 characters per line (enforced) |
| Line numbers | Every 5 lines, right-aligned in gutter, 7.5pt, gray |
| Syntax (print) | Keywords bold, strings italic, comments gray italic |
| Syntax (digital) | Full color highlighting (SQL keywords blue, strings green, etc.) |

### Line Length Enforcement

27 code blocks across 17 files currently have lines exceeding 80 characters. These must be reformatted before PDF generation (see `roadmap.md` for the full list).

---

## 7. Table Styling

With 179 tables across the book, a single consistent style is essential.

### Basic Table Layout

```
┌─────────────────────────────────────────────┐
│ Metric            │ Definition    │ Target  │  ← 70% black bg, white bold text
├──────────────────┼───────────────┼─────────┤
│ Pipeline Coverage │ Total pipe /   │ 3.0x    │  ← alternating rows
│                    │ quota          │         │     5% black stripe
├──────────────────┼───────────────┼─────────┤
│ Win Rate         │ Deals won /    │ 35%     │  ← white row
│                   │ total closed   │         │
└─────────────────────────────────────────────┘
```

| Element | Style |
|---------|-------|
| Font | 8.5pt sans-serif, 11pt leading |
| Header | 70% black background, white bold text |
| Body rows | Alternating white / 5% black |
| Vertical rules | None (open table style) |
| Horizontal rules | Thin (0.5pt) between header and body, none between body rows |
| Alignment | Text left, numbers right |

### Wide Table Handling

Tables with 6+ columns (9 tables in 6 files) need special treatment:

| Columns | Treatment |
|:-------:|-----------|
| **6** | Reduce to 8pt font, keep portrait |
| **7-8** | Landscape page, or split into sub-tables |
| **9+** | Landscape required |

The 8-column funnel table in ch27 and the 7-column Skills Matrix in ch26 are the worst offenders. The Skills Matrix can be transposed (roles become rows, skills become columns) for a portrait-friendly layout.

---

## 8. Figure / Diagram Styling

### Mermaid Diagrams

Mermaid diagrams render natively in the browser during PDF generation. The pipeline:

1. Wraps ` ```mermaid` blocks in `<div class="mermaid">` during markdown parsing
2. Mermaid JS (loaded from CDN) auto-renders them to SVG in the browser
3. Puppeteer captures the fully rendered page as PDF

Styling is set via `mermaid.initialize()` config:
- Font: 11px sans-serif (`fontSize`)
- Line color: `#1B2A4A` (navy) via `themeVariables.lineColor`
- Fill: White boxes with navy borders via `primaryColor`, `primaryBorderColor`
- Background: Transparent
- Width: Constrained to 5.5in via `max-width` CSS with `height: auto` for proper scaling

### Figure Numbers

Each diagram gets a figure number per chapter (e.g., "Figure 5.1: Territory Alignment Process"). Captions are 9pt italic below the figure.

### Diagram Scaling

- **Small diagrams** (<30 mermaid lines): Full text-block width, portrait
- **Medium diagrams** (30-50 lines): 80% width, centered
- **Large diagrams** (50+ lines): Landscape page or split into sub-diagrams

See `roadmap.md` for the per-file diagram action plan.

---

## 9. List Styling

| List Type | Style |
|-----------|-------|
| **Bullet lists** | `•` (bullet) at first level, `–` (en dash) at second level, flush left with hanging indent |
| **Numbered lists** | `1.` aligned right, 0.25" indent, hanging |
| **Key Outcomes** | Checkmark icon (digital) or `›` (print), bold text |
| **Executive mandates** | Same as Key Outcomes |

All lists use consistent indentation: 0.25" per level. The 3-space indentation errors in 7 files (ch08, ch09, ch10, ch21, ch23, ch24, ch27) must be normalized to 2-space or 4-space multiples.

---

## 10. Front Matter

| Element | Notes |
|---------|-------|
| **Title page** | Book title (20pt bold), subtitle (14pt), author (12pt). Centered, 1/3 down the page. |
| **Copyright page** | Standard: copyright year, ISBN (if any), edition, printer. 8pt, centered or left. |
| **Table of contents** | **Does not exist yet** — must be generated. Shows Part headers + chapter titles. Parts in bold, chapters indented. |
| **Foreword** (optional) | By a guest contributor (RevOps leader). Italic body, author name in bold at end. |
| **Preface** (optional) | Author's introduction to the book and its audience. |

---

## 11. Back Matter

| Element | Notes |
|---------|-------|
| **Glossary** | Already exists as `appendix-glossary.md`. 3 columns: Term / Definition / Also Known As. 9pt sans-serif. |
| **Index** | Needs to be built. Should cover key terms, personas, metrics, SQL patterns, and frameworks. |
| **About the Author** | Bio, photo (optional), social/contact. 10pt. |

---

## 12. PDF Pipeline Recommendations

The markdown-to-PDF pipeline must support all of the above. Options ranked by capability:

### Option A: Pandoc + xelatex (recommended)

```
pandoc ch*.md appendix*.md -o book.pdf \
  --pdf-engine=xelatex \
  --template=revops-template.tex \
  --toc \
  --top-level-division=part \
  --from=markdown+smart \
  -V mainfont="Minion Pro" \
  -V sansfont="Myriad Pro" \
  -V monofont="Inconsolata"
```

**Pros**: Full control over typography, layout, headers/footers. Mature ecosystem. Support for landscape pages, callout boxes, syntax highlighting (minted), figure numbering.
**Cons**: Requires LaTeX template development. Mermaid diagrams need pre-rendering step.

### Option B: mdBook + custom print CSS

**Pros**: Simpler setup, Rust-based, fast. Good for digital PDF.
**Cons**: Limited print layout control. No landscape page support. Less suited for print book.

### Option C: Node.js pipeline (Puppeteer + weasyprint)

**Pros**: Full CSS control, mermaid renders natively in headless Chrome.
**Cons**: Print CSS is less predictable than LaTeX. Landscape pages are tricky. Running headers/footers in CSS are browser-specific.

### Recommended Pipeline

```
Step 1: Pre-process markdown
  │  Normalize list indentation (2-space multiples)
  │  Reflow code blocks to ≤ 80 chars
  │  Convert `→` to `->`, `—` to `---`
  │
Step 2: Render mermaid blocks
  │  Extract ```mermaid → render as SVG
  │  Generate figure captions and numbering
  │  Resize for text block width
  │
Step 3: Pandoc + xelatex
  │  Custom LaTeX template for:
  │    • Chapter opener layout
  │    • Part opener pages
  │    • Callout boxes (tcolorbox)
  │    • Table style
  │    • Code block style (minted)
  │    • Landscape pages for wide content
  │
Step 4: Post-process
  │  Generate index
  │  Check cross-references
  │  Final PDF proof
```

---

## 13. Open Issues (Requiring Decisions)

1. **Part VII header**: ch23–ch26 lack `# Part VII:` — needs to be added with a part title (suggestion: "Advanced Revenue Operations")
2. **Table of contents**: Needs to be created from scratch
3. **Font licensing**: Minion Pro and Myriad Pro are Adobe fonts (licensed). If unavailable, specify open-source alternatives (EB Garamond + Inter)
4. **Index**: Requires a separate pass to identify indexable terms across all chapters
5. **Mermaid rendering tool**: Need to decide on the tool — mermaid CLI (`mmdc`), mermaid.ink API, or a custom renderer
6. **Print vs. digital**: One PDF for both, or separate versions? Digital can use color, print needs grayscale-safe palette
