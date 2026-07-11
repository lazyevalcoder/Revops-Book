# Chart Styling & Smart Layout — Implementation Status

## Goal

Per-block analysis selects optimal rendering strategy. Implemented in `mermaidify.js` as the decision matrix (`analyzeBlock` + `makeDecision`).

---

## 1. Block Analysis Engine ✓ (implemented)

`analyzeBlock(d2Source)` returns:

| Field | Type | Description |
|---|---|---|
| `nodeCount` | int | Unique nodes |
| `edgeCount` | int | Total edges |
| `labelCount` | int | Labeled edges |
| `maxChainDepth` | int | Longest consecutive path |
| `hasSubgraphs` | bool | Subgraph containers present |
| `hasFeedback` | bool | Cycle/back-edge present |
| `subgraphCount` | int | Number of subgraph containers |
| `maxSubgraphNodeCount` | int | Largest subgraph's node count |
| `crossEdges` | int | Edges between different subgraphs |
| `isPureChain` | bool | Strictly linear (no branches >2) |
| `isDense` | bool | Edge count > 1.5× node count |
| `labelRatio` | float | Labeled edges / total edges |

---

## 2. Decision Matrix — `makeDecision()` ✓ (implemented)

| Condition | Layout | Columns | Orient | Notes |
|---|---|---|---|---|
| Has subgraphs, ≥2 cross-edges, ≤4 subgraphs, ≤20 nodes | flowchart | 1 | LR | Subgraph dir TD |
| Has subgraphs, otherwise | flowchart | 1 | TD | Subgraph dir depends on size |
| Label ratio > 0.5, labeled edges dominate | flowchart | 1 | TD | Warning if >12 nodes |
| Pure chain + labels, no feedback | flowchart | ceil(n/2), max 4 | TD | Snake wrap |
| Pure chain + labels **+ feedback** | flowchart | 1 | TD | Single col for back-arrow clarity |
| Pure chain, no labels, ≤3 nodes | flowchart | 1 | TD | Too small for block-beta |
| Pure chain, no labels, ≤7 nodes | block-beta | 3–4 | TD | Compact |
| Pure chain, no labels, >7 nodes | block-beta | 5 | TD | Warning: consider splitting |
| Large (>15n or >20e) | flowchart | ceil(n/4), max 5 | TD | Warning |
| Everything else | flowchart | 1 | TD | Default fallback |

---

## 3. Snake/Zigzag Layout ✓ (implemented in `generateSnake()`)

For chains with `columns ≥ 2`, nodes are wrapped into invisible subgraph rows:

```
flowchart TD
  subgraph row0[" "]
    direction LR
    N0["Lead"] --> N1["MQL"] --> N2["SAL"]
  end
  N2 --> N3
  subgraph row1[" "]
    direction LR
    N3["SQL"] --> N4["Opportunity"]
  end
  style row0 fill:none,stroke:none
  style row1 fill:none,stroke:none
```

---

## 4. block-beta Layout ✓ (implemented in `d2ToBlockBeta()`)

For unlabeled pure chains ≤7 nodes, uses mermaid block-beta syntax:

```
block-beta
  columns 3
  N0["Lead"] N1["MQL"] N2["SAL"]
  N3["SQL"] N4["Opportunity"] space
  N0 --> N1
  N1 --> N2
  N2 --> N3
  N3 --> N4
```

---

## 5. Per-Block Recommendations (ch01–ch05 — applied)

| Block | Layout | Columns | Orient | Why |
|---|---|---|---|---|
| ch01 Lifecycle chain | flowchart TD | 1 | TD | Feedback loop needs single col |
| ch01 Departmental Coverage | flowchart LR | 1 | LR | Subgraphs with cross-edges |
| ch01 Core Objects | flowchart TD | 1 | TD | Labeled edges (label ratio > 0.5) |
| ch01 Order-to-Cash | flowchart TD | 1 | TD | Labeled edges |
| ch01 Lead-to-Cash 1 | block-beta | 5 | TD | 5-node unlabeled chain, zigzag |
| ch01 Lead-to-Cash 2 | block-beta | 5 | TD | 5-node unlabeled chain, zigzag |
| ch02 Quote-to-Cash by Model | flowchart TD | 1 | TD | 4 subgraphs, no cross-edges |
| ch02 ARR Change Drivers | flowchart TD | 1 | TD | Dense (8e, 6n) star pattern |
| ch02 SaaS Data Model | flowchart TD | 1 | TD | All edges labeled |
| ch02 Marketplace Data Model | flowchart TD | 1 | TD | All edges labeled |
| ch02 Services Data Model | flowchart TD | 1 | TD | All edges labeled |
| ch03 Customer Journey Flow | flowchart TD | 1 | TD | Feedback loop, was LR→TD to avoid overflow |
| ch03 Buying Group Dynamics | flowchart TD | 1 | TD | Small labeled diagram |
| ch03 Handoff Points | flowchart TD | 1 | TD | 5 subgraphs with cross-edges → LR |
| ch03 Customer Health Model | flowchart TD | 1 | TD | Labeled edges |
| ch03 Customer Journey Object Model | flowchart TD | 1 | TD | 10 entities, was erDiagram→flowchart (1932→742px) |
| ch04 GTM Models | flowchart TD | 1 | TD | Labeled, 3 subgraphs |
| ch04 GTM Function Coverage | flowchart LR | 1 | LR | 5 subgraphs with cross-edges, was LR→TD reverted |
| ch04 FTE Distribution | block-beta | 5 | TD | 5-node unlabeled chain |
| ch04 Lead-to-Cash 2 | flowchart TD | 1 | TD | Labeled edges |
| ch04 Sales Stage Progression | flowchart TD | 1 | TD | Labeled chain |
| ch04 GTM Data Model | flowchart TD | 1 | TD | Labeled ER-style |
| ch05 Segment-to-GTM Mapping | flowchart LR | 1 | LR | 3 subgraphs with cross-edges |
| ch05 Territory Design Process | flowchart TD | 1 | TD | Feedback loop, was LR→TD to avoid overflow |
| ch05 Account Assignment Logic | flowchart TD | 1 | TD | Decision tree with labels |
| ch05 Account Segmentation Data Model | flowchart TD | 1 | TD | Labeled edges, was erDiagram→flowchart (981→445px) |

---

## 6. Config Override System ✓ (implemented)

`diagram-config.json` supports per-block overrides:

```json
{
  "_note": "Override when matrix picks wrong",
  "ch01-introduction-to-revenue-operations.md": [],
  "ch02-business-models-and-revenue-models.md": []
}
```

Blocks are matched by index. Each override supports: `renderer`, `orientation`, `columns`, `layout`, `subgraphDir`, `warning`.

---

## 7. Future Considerations

- **Width estimation** — Predict if LR will overflow 5.5in before rendering
- **Auto font-size scaling** — For large node labels
- **Landscape page breaks** — For monster blocks (>8 nodes, >6 labeled edges)
- **Block splitting** — Split one d2 block into multiple mermaid diagrams
