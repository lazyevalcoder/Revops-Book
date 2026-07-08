# PDF Conversion Checklist

## A. Markdown Source (Pre-flight — automated)

- [ ] No leftover ` ```mermaid ` blocks — all converted to ` ```d2 `
- [ ] No setext heading bugs — text line immediately followed by `---`
- [ ] Assessment section at position 8 (not 6)
- [ ] MCQ options have `- ` prefix (`   - a)` not `   a)`)
- [ ] Long d2 chains (>5 nodes in `direction: right`) split into ≤5-node segments
- [ ] ER diagrams with >6 entities split into smaller diagrams
- [ ] Blank line before `---` dividers

## B. PDF Output (Visual review)

- [ ] Diagrams render at readable font size (>8px effective)
- [ ] No diagram clipped or awkwardly spanning page break
- [ ] No empty pages mid-chapter
- [ ] No widow headings (heading alone at page bottom)
- [ ] Code blocks have syntax highlighting
- [ ] Tables render with correct widths
- [ ] Running header present on page 2+
- [ ] Page numbers present at bottom right

## C. Content Integrity

- [ ] All sections present and in correct order (1→8)
- [ ] No corrupt or empty SVG output from d2
- [ ] No leftover placeholder comments in HTML
