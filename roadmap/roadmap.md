# RevOps Book — PDF Diagram Roadmap

## Problem

The book contains **140 mermaid diagrams** across 27 chapters. When converting to a printed book format (~4.5" text width), many diagrams will overflow the page width or require uncomfortable scaling that makes text unreadable.

## Diagram Inventory

| Type | Count | Width Risk |
|------|-------|-----------|
| Flowchart TD/TB (top-to-bottom) | ~71 | Low — depth is fine; check node label length |
| Flowchart LR (left-to-right) | ~38 | **High** — inherently wide, worst on portrait pages |
| ER diagrams | 27 | **High** — many entities × many fields = very wide |
| State diagrams | 2 | Low — compact by nature |
| Sequence diagrams | 1 | Medium — auto-scales but can get wide |

## Recommended Approach: Hybrid (Option 6)

### Principle

Pick the right representation per diagram based on complexity, not a one-size-fits-all rule. Preserve visual diagrams where they fit naturally; convert to structured text where they don't.

### Rules

#### ER diagrams → Entity reference tables

Replace all 27 `erDiagram` blocks with Markdown tables. Each entity gets a compact table listing:
- Column name
- Type (key, FK, metric, dimension)
- Brief description

Relationships are documented inline via FK notes (e.g., "FK → dim_account.account_id"). This is both more print-friendly and more useful as a reference for the reader.

#### LR flowcharts → TD direction (where possible)

Many `flowchart LR` diagrams can be rewritten as `flowchart TD` without losing meaning. For flows that are inherently horizontal (e.g., a sales stage progression in ch07), keep LR but ensure node labels are short.

For especially wide LR flows (ch09 Q2C: 34 lines LR, ch23: 50 lines LR), break into sub-diagrams or present as numbered step lists.

#### Large TD/TB flowcharts → sub-diagrams or step lists

Flowcharts with 40+ lines and long node labels (ch10: 51 lines, ch25: 52/61 lines, ch26: 48 lines, ch27: 48 lines) should be split into 2-3 smaller focused diagrams, or converted to a nested bullet/step list if the logic is simple branching.

#### Landscape inserts (for the true monsters)

A few diagrams are too valuable to lose and too complex to flatten into text:

| Diagram | File | Lines | Why it stays visual |
|---------|------|-------|---------------------|
| CRM schema ERD | ch11 | 148 | The canonical RevOps data model; reference diagram |
| Integration data flow | ch14 | 72 | Shows system interaction patterns |
| NBA decision architecture | ch23 | 63 | Illustrates NBA flow logic |
| Case study data model | ch27 | 91 | Integrates all chapter models |

These render as full-page landscape images. In LaTeX: `\begin{landscape}` + `\includegraphics`. Readers rotate the book. Acceptable for <5 diagrams in a ~300-page book.

## Per-File Action Plan

| File | TD Flowcharts | LR Flowcharts | ERDs | Notes |
|------|--------------|---------------|------|-------|
| ch01 | 2 | 1 | 1 | All small; fine as-is |
| ch02 | 2 | 1 | 3 | ERDs → tables |
| ch03 | 3 | 1 | 1 | ERD → table |
| ch04 | 2 | 2 | 2 | Check LR width; ERDs → tables |
| ch05 | 2 | 1 | 1 | ERD → table |
| ch06 | 2 | 2 | 1 | ERD → table |
| ch07 | 3 | 1 | 2 | LR → TD if practical; ERDs → tables |
| ch08 | 3 | 1 | 1 | ERD → table |
| ch09 | 2 | 2 | 1 | **35-line TD** may need sub-diagrams; ERD → table |
| ch10 | 4 | 1 | 1 | **51-line TD** → sub-diagrams or step list; ERD → table |
| ch11 | 1 | 1 | 1 | **148-line ERD** → landscape insert |
| ch12 | 2 | 2 | 1 | Check LR; ERD → table |
| ch13 | 3 | 3 | 1 | **71-line ERD** → table |
| ch14 | 3 | 3 | 1 | **72-line ERD** → landscape insert? or table |
| ch15 | 1 | 1 | 1 | Fine; ERD → table |
| ch16 | 1 | 1 | 1 | Fine; ERD → table |
| ch17 | 1 | 1 | 1 | Fine; ERD → table |
| ch18 | 1 | 1 | 0 | Fine as-is |
| ch19 | 2 | 1 | 1 | ERD → table |
| ch20 | 2 | 1 | 1 | ERD → table |
| ch21 | 2 | 1 | 1 | ERD → table |
| ch22 | 4 | 1 | 1 | ERD → table |
| ch23 | 2 | 2 | 2 | **50-line LR** → break; **63/66-line ERDs** → tables |
| ch24 | 2 | 1 | 1 | **62-line ERD** → table |
| ch25 | 4 | 2 | 1 | **52/61-line TDs** → sub-diagrams; ERD → table |
| ch26 | 3 | 1 | 1 | **48-line TD** → sub-diagrams; ERD → table |
| ch27 | 5 | 4 | 2 | **91-line ERD** → landscape insert; many LRs → TD |

## Implementation Order

1. **ERDs → tables** (27 blocks, mechanical conversion, high impact)
2. **LR → TD direction changes** (one-by-one, check readability)
3. **Large flowchart splitting** (ch09, ch10, ch23, ch25, ch26, ch27)
4. **Landscape inserts setup** (ch11, ch14, ch23, ch27 — last because it requires LaTeX tooling)

## Tooling

For PDF generation, the current markdown → PDF pipeline (whatever it is) needs to:
- Render mermaid blocks as SVG/PNG images
- Support `\begin{landscape}` and `\includegraphics` for full-page inserts
- Allow per-image scaling via `width=` or `scale=` parameters

If the current pipeline doesn't support landscape inserts, options include:
- **Pandoc** with `--pdf-engine=xelatex` and landscape LaTeX packages
- **md-to-pdf** with custom CSS for print media
- Pre-render oversized mermaid blocks as separate images and embed them in the appropriate orientation

---

# Beyond Diagrams — Other PDF Conversion Issues

## 1. Code Blocks That Overflow Page Width

A printed book page fits roughly **80 monospace characters per line** at a readable 9pt font. Lines longer than 80 chars will overflow, get clipped, or force uncomfortable font scaling.

### 27 code blocks across 17 files have lines >80 chars

| File | Block | Max Line Length | What to Fix |
|------|-------|:---------------:|-------------|
| ch07 | ASCII art separator | **183** | Replace long separator line with a shorter one |
| ch07 | Pipeline stage text | **120** | Shorten or wrap |
| ch22 | Mermaid node label | **116** | Split node text or use `<br/>` |
| ch02 | Mermaid node label | **105** | Shorten long flowchart node text |
| ch21 | Mermaid node label | **103** | Shorten or use `<br/>` |
| ch24 | Expected value formula | **102** | Break formula across lines |
| ch22 | Mermaid node label | **96** | Shorten or use `<br/>` |
| ch21 | Formula example | **95** | Break across lines |
| ch18 | SQL subquery | **94** | Reflow SQL: break long lines at operators |
| ch14 | Integration pipeline text | **93** | Shorten or wrap |
| ch18 | SQL CASE statement | **91** | Reflow: one condition per line |
| ch09 | Process flow text | **91** | Shorten or wrap |
| ch25 | Mermaid node text | **91** | Shorten or use `<br/>` |
| ch23 | Mermaid decision node | **90** | Shorten or use `<br/>` |
| ch27 | Mermaid node text | **90** | Shorten or use `<br/>` |
| ch22 | Mermaid node text | **90** | Shorten or use `<br/>` |
| ch13 | Formula text | **88** | Break across lines |
| ch18 | Mermaid node text | **87** | Shorten or use `<br/>` |
| ch18 | SQL CREATE TABLE | **87** | Reflow: one column per line |
| ch19 | Mermaid node text | **87** | Shorten or use `<br/>` |
| ch13 | Mermaid class def | **87** | Shorten |
| ch22 | Mermaid node text | **85** | Shorten |
| ch06 | Formula text | **84** | Break across lines |
| ch15 | Mermaid node text | **82** | Shorten |
| ch08 | Mermaid node text | **82** | Shorten |
| ch03 | Mermaid node text | **82** | Shorten |
| ch09 | List item text | **81** | Shorten |

### 1 inline code snippet >80 chars

| File | Line | Length | Content |
|------|------|:------:|---------|
| ch27 | 616 | **99** | ``Final Forecast = 0.60 * (Stage-Weighted Commit) + 0.25 * (ML Prediction) + 0.15 * (Rep Judgment)`` |

Convert to a display code block with line breaks, or present as a bullet list of weighted terms.

### Fix: Reflow code blocks to ≤80 chars

- **SQL**: Break long `SUM(CASE WHEN ...)` lines — one condition per line. Use standard SQL formatting tools (sqlformat.org, pgFormatter).
- **Mermaid node labels**: Split long labels with `<br/>` tags, or shorten the prose.
- **ASCII art**: Replace long separator lines with `---` or similar short dividers.

---

## 2. Wide Markdown Tables

### 9 tables with 6-9 columns across 6 files

| File | Columns | Rows | Content |
|------|:-------:|:----:|---------|
| ch12 | **6** | 4 | Field Mapping Template |
| ch17 | **6** | 5 | Rep Pipeline Quality |
| ch21 | **6** | 4 | Territory Quality |
| ch25 | **6** | 4 | Stage/Tool Profile |
| ch25 | **6** | 4 | RevOps Staffing Model |
| ch26 | **7** | **11** | Skills Matrix |
| ch27 | **6** | 3 | Quota Design |
| ch27 | **6** | 2 | Account Distribution |
| ch27 | **8** | 3 | Funnel Data (Visit → Won stages) |

**ch27** is the most affected — its 8-column funnel table spans Visit through Won stages across months.

### Fix options per table width

| Columns | Fix |
|:-------:|-----|
| **6 cols** | Fit at 8-9pt font in portrait. Reduce font size for these tables only. |
| **7-8 cols** | Restructure: transpose rows↔columns, split into 2 focused tables, or rotate to landscape. |
| **9+ cols** | Landscape required. |

---

## 3. Unicode Characters That May Not Render

| Character | Count | Files | Risk | Fix |
|-----------|:-----:|:-----:|:----:|-----|
| Right arrow `→` (U+2192) | **201** | 18 files | Medium — many PDF fonts lack this glyph | Replace with ASCII `->` in inline text |
| Em dash `—` (U+2014) | **93** | 17 files | Low — most fonts have it | Replace with `---` if using a basic PDF engine |
| En dash `–` (U+2013) | ~10 | 5 files | Low | Replace with `--` if needed |
| Smart quotes `"" ''` | **1,370** | All 28 files | Low — modern fonts support them | Verify the PDF font covers U+201C/U+201D/U+2018/U+2019 |
| Non-breaking space (U+00A0) | 2 | ch20, ch27 | Low — causes odd line breaks | Replace with regular space |

### Fix

If using a LaTeX-based pipeline (Pandoc + xelatex), smart quotes and dashes are handled automatically by `--smart` or `--from=markdown+smart`. If using a simpler PDF engine, do a global find-and-replace:

```bash
# Convert em dashes to ---
# Convert smart quotes to straight quotes
# Convert → to ->
```

---

## 4. Heading Structure Inconsistency

### The problem

| Chapters | Style | Structure |
|----------|-------|-----------|
| **ch01–ch22** | 8-section template | H3: "1. Concepts", "2. Process Maps", ..., "5. Case Studies", "6. Executive View", "7. RevOps View", "8. Assessment" |
| **ch23–ch26** | Numbered sub-sections | H3: "23.1.1", "23.2.1", "23.3.1", etc. |
| **ch27** | Free-form | Mixed H3 headings, standalone "Conclusion" with no number |
| **Appendix** | Glossary | H2 only, no standard structure |

This produces an inconsistent table of contents in the PDF — chapters 1-22 will show clean section names, while chapters 23-26 show cryptic decimal section numbers.

### Fix

Choose one style and apply it to all chapters. Recommended: convert ch23–ch26 to the 8-section template used by ch01–ch22. Map the numbered sub-sections to the standard sections: Concepts, Process Maps, Data Models, Metrics, Case Studies, Executive View, RevOps View, Assessment (currently sections 5-8).

---

## 5. HTML `<br/>` in Mermaid Node Labels (ch19–ch22)

Used in `flowchart` blocks to create multi-line box labels:

```mermaid
flowchart TD
  A[External Analysis<br/>Market Size<br/>Trends]
```

**Risk**: If the PDF engine renders mermaid by first extracting and converting to SVG, this works fine. If it processes the markdown text before rendering, `<br/>` may be stripped.

**Fix**: Test these 4 files specifically. If `<br/>` doesn't work, use mermaid's native line-break syntax (newlines within `[...]` node labels, which mermaid supports in most renderers).

---

## 6. Inconsistent List Indentation (7 files)

Nested lists with 3-space indentation instead of 2 or 4:

| File | Lines | Issue |
|------|-------|-------|
| ch08 | 383-386, 426-431 | 3-space sub-list indent |
| ch09 | 534-538 | 3-space sub-list indent |
| ch10 | 508-512, 552-561 | 3-space sub-list indent |
| ch21 | 74-77 | 3-space sub-list indent |
| ch23 | 545-550 | 3-space sub-list indent |
| ch24 | 416 | 15-space indent (outlier) |
| ch27 | 365-367 | 3-space sub-list indent |

**Risk**: PDF engines may flatten the nesting, turning sub-items into top-level items.

**Fix**: Normalize all list indentation to 2-space or 4-space multiples. The 15-space outlier in ch24 should be corrected to 12 or 16 spaces.

---

## 7. Pipe Table Column Mismatch (ch27)

One table in ch27 has a separator row with 6 columns but a data row with 8 columns. Some PDF engines will reject this or render it incorrectly.

**Fix**: Align the column count in the separator row with the widest data row (8 columns).

---

## Summary: Priority Order

| Priority | Issue | Scope | Effort |
|:--------:|-------|-------|:------:|
| **P0** | Code blocks >80 chars | 27 blocks in 17 files | 2-3 hours of formatting |
| **P0** | Wide tables (6+ cols) | 9 tables in 6 files | 1-2 hours per table type |
| **P1** | Unicode arrows `→` | 201 occurrences in 18 files | 15 min global find-replace |
| **P1** | List indentation | 7 files | 30 min |
| **P1** | Pipe table mismatch | ch27 | 5 min |
| **P2** | Heading structure | ch23–ch27 | 1-2 hours (requires content decisions) |
| **P2** | Em dashes `—` | 93 occurrences | 10 min global find-replace |
| **P3** | Non-breaking spaces | 2 occurrences | 2 min |
| **P3** | `<br/>` in mermaid labels | 4 files | Test and verify |
