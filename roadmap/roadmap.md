# RevOps Book — PDF Diagram Roadmap

## Problem

The book contains ~140 mermaid diagrams across 27 chapters. When converting to a printed book format (5.5" text width), many diagrams overflow the page width or require scaling that makes text unreadable.

## Current Status

| Chapter | Status | Diagrams | Verified |
|---------|--------|----------|----------|
| ch01 | Done | 6 mermaid blocks | ✓ PDF verified |
| ch02 | Done | 6 mermaid blocks | ✓ PDF verified |
| ch03 | Done | 5 mermaid blocks | ✓ PDF verified |
| ch04 | Done | 6 mermaid blocks | ✓ PDF verified |
| ch05 | Done | 4 mermaid blocks | ✓ PDF verified |
| ch06 | Done | 8 mermaid blocks | ✓ PDF verified |
| ch07 | Done | 8 mermaid blocks | ✓ PDF verified |
| ch08–ch27 | Not started | ~103 blocks | — |

## Diagram Handling Approach

All diagrams use ` ```mermaid ` directly in the markdown. The pipeline passes them through to the browser for native mermaid rendering. A **decision matrix** (`mermaidify.js` → `analyzeBlock` + `makeDecision`) suggests optimal layout per block:

### Layout decision rules (applied)

| Condition | Layout | Columns | Orientation |
|-----------|--------|---------|-------------|
| Subgraphs with cross-edges ≥2, ≤4 subgraphs | flowchart | 1 | LR |
| Label ratio >0.5 (labeled edges dominate) | flowchart | 1 | TD |
| Pure chain with labels, no feedback | flowchart | Math.ceil(n/2), max 4 | TD (snake) |
| Pure chain with labels + feedback | flowchart | 1 | TD |
| Pure chain, no labels (≤3 nodes) | flowchart | 1 | TD |
| Pure chain, no labels (≤7 nodes) | block-beta | 3 | TD |
| Large diagram (>15n or >20e) | flowchart | Math.ceil(n/4), max 5 | TD |
| Everything else | flowchart | 1 | TD |

## Per-File Action Plan

| File | TD | LR | Subgraphs | block-beta | Notes |
|------|----|----|-----------|------------|-------|
| ch01 | 3 | 1 | 1 | 2 | ✓ Done. LR subgraph cross-diagram, block-beta for pure chains |
| ch02 | 4 | 0 | 1 | 0 | ✓ Done. Subgraph quote-to-cash, rest labeled flowcharts |
| ch03 | 3 | 1 | 1 | 0 | ✓ Done. LR→TD conversion (8-node chain with feedback), erDiagram→flowchart |
| ch04 | 4 | 2 | 0 | 0 | ✓ Done. LR→TD conversion (9-node chain, 5-subgraph), rest labeled flowcharts |
| ch05 | 3 | 1 | 0 | 0 | ✓ Done. LR→TD conversion (9-node feedback chain), erDiagram→flowchart |
| ch06 | 7 | 0 | 0 | 0 | ✓ Done. All TD labeled flowcharts, revenue planning models |
| ch07 | 6 | 0 | 2 | 0 | ✓ Done. Lead lifecycle + scoring decision tree, lead management flow |
| ch08 | — | — | — | — | Not started |

## Tooling

PDF pipeline: `pdf-build/convert.js` — marked → puppeteer → PDF with inline mermaid rendering.

Key config:
- **CSS**: `.mermaid svg { max-width: 5.5in !important; height: auto; }` — fits diagrams to content width
- **Mermaid init**: `{ theme: 'base', fontSize: '11px', flowchart: { useMaxWidth: false, htmlLabels: true, padding: 4, nodeSpacing: 12, rankSpacing: 12 } }`
- **Viewport**: 528px × 900px (matches 5.5in text width)
- **Page**: 7in × 10in, margins: L=0.75in, R=0.6in, T=0.9in, B=0.75in

---

# Beyond Diagrams — Other PDF Conversion Issues

... (rest of the content about code blocks, tables, unicode, headings, etc. stays the same)

---

## Summary: Priority Order

| Priority | Issue | Scope | Effort |
|:--------:|-------|-------|:------:|
| **P0** | Convert ch08–ch27 | 20 chapters × ~5 diagrams each | 2–3 days |
| **P0** | Verify each diagram fits page | 140+ diagrams | Per chapter |
| **P1** | Adjust matrix for edge cases | As discovered | Ongoing |
| **P2** | Code blocks >80 chars | 27 blocks in 17 files | 2–3 hours |
| **P2** | Wide tables (6+ cols) | 9 tables in 6 files | 1–2 hours |
