# PDF Conversion Checklist

## A. Markdown Source (Pre-flight)

- [ ] No setext heading bugs — `---` preceded by blank line
- [ ] Assessment section at position 8 (not 6)
- [ ] MCQ options have `- ` prefix (`   - a)` not `   a)`)
- [ ] Blank line before `---` dividers

## B. Diagrams

- [ ] Run `autoconfigure()` from `mermaidify.js` on each block — review recommendations
- [ ] Layout matches matrix (flowchart TD/LR, block-beta as appropriate)
- [ ] Columns correctly set (1 for single-col, 3–5 for snake/block-beta)
- [ ] Feedback-loop chains use single column
- [ ] LR subgraph diagrams fit within 5.5in page width
- [ ] No ` ```d2 ` blocks remain (all should be ` ```mermaid `)
- [ ] No ` ```text ` ASCII trees remain (convert to mermaid flowchart)

## C. PDF Output (Visual review)

- [ ] Diagrams render at readable font size
- [ ] No diagram clipped or awkwardly spanning page break
- [ ] No empty pages mid-chapter
- [ ] No widow headings (heading alone at page bottom, chart on next)
- [ ] No orphan headings (h4+mermaid split across pages — verify compact spacing fits within page)
- [ ] Code blocks have syntax highlighting
- [ ] Tables render with correct widths
- [ ] Page numbers present at bottom right

## D. Content Integrity

- [ ] All sections present and in correct order (1→8)
- [ ] No corrupt or empty mermaid diagrams
- [ ] No leftover placeholder comments in HTML
