export function analyzeBlock(d2Source) {
  const lines = d2Source.split('\n');
  const edges = [];
  const nodeLabels = {};
  const subgraphs = {};
  let currentSubgraph = null;
  let hasSubgraphs = false;
  let subgraphDepth = 0;
  let maxSubDepth = 0;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (/^(direction|shape|style|layout)\b/.test(line)) continue;

    const subStart = line.match(/^(\S[\w\s-]*\w)\s*:\s*\{$/);
    if (subStart) {
      hasSubgraphs = true;
      if (currentSubgraph !== null) subgraphDepth++;
      maxSubDepth = Math.max(maxSubDepth, subgraphDepth);
      currentSubgraph = subStart[1];
      subgraphs[currentSubgraph] = { nodes: [], edges: [] };
      continue;
    }

    if (line === '}') {
      if (currentSubgraph) subgraphDepth = Math.max(0, subgraphDepth - 1);
      currentSubgraph = null;
      continue;
    }

    if (line.includes('->')) {
      const parts = line.split('->');
      for (let i = 0; i < parts.length - 1; i++) {
        const from = parts[i].trim();
        const toPart = parts[i + 1].trim();
        const labeled = toPart.match(/^(\S+(?:\.\S+)*)\s*:\s*"([^"]*)"\s*$/);
        const unlabeled = toPart.match(/^(\S+(?:\.\S+)*)\s*:\s+(\S+)\s*$/);
        let to, label = null;
        if (labeled) { to = labeled[1]; label = labeled[2]; }
        else if (unlabeled) { to = unlabeled[1]; label = unlabeled[2]; }
        else { to = toPart.replace(/:.*$/, '').trim(); }
        edges.push({ from, to, label });
      }
    }
  }

  const nodeSet = new Set();
  for (const e of edges) { nodeSet.add(e.from); nodeSet.add(e.to); }

  const labelCount = edges.filter(e => e.label).length;
  const nodeCount = nodeSet.size;
  const edgeCount = edges.length;

  const succ = {};
  const pred = {};
  for (const e of edges) {
    (succ[e.from] = succ[e.from] || []).push(e.to);
    (pred[e.to] = pred[e.to] || []).push(e.from);
  }

  // Longest path via DFS (safe for our small DAGs, ≤25 nodes)
  let maxChainDepth = 0;
  for (const start of nodeSet) {
    const dfs = (node, depth, visited) => {
      if (visited.has(node)) return;
      visited.add(node);
      if (depth > maxChainDepth) maxChainDepth = depth;
      for (const next of (succ[node] || [])) dfs(next, depth + 1, visited);
      visited.delete(node);
    };
    dfs(start, 1, new Set());
  }

  // Count total degree deviation from linearity (allow 1 for feedback edge)
  let chainViolations = 0;
  for (const n of nodeSet) {
    const out = (succ[n] || []).length;
    const ins = (pred[n] || []).length;
    if (out > 2 || ins > 2) { chainViolations = 999; break; }
    if (out > 1) chainViolations += (out - 1);
    if (ins > 1) chainViolations += (ins - 1);
    if (out === 0 && ins === 0) { chainViolations = 999; break; }
  }
  // Threshold ≤1 allows exactly one feedback edge (e.g. lifecycle chain)
  let isPureChain = nodeCount >= 2 && chainViolations <= 1;
  if (isPureChain && nodeCount > 2) {
    const visited = new Set();
    const dfs = (n) => { if (visited.has(n)) return; visited.add(n); for (const s of (succ[n] || [])) dfs(s); for (const p of (pred[n] || [])) dfs(p); };
    const first = nodeSet.values().next().value;
    if (first) dfs(first);
    if (visited.size !== nodeCount) isPureChain = false;
  }

  const labelRatio = edgeCount > 0 ? labelCount / edgeCount : 0;
  const isDense = edgeCount > nodeCount * 1.5;
  let hasFeedback = false;
  if (isPureChain) {
    hasFeedback = edgeCount >= nodeCount;
  } else {
    const visiting = new Set();
    const visitedC = new Set();
    function detectCycle(n) {
      if (visiting.has(n)) { hasFeedback = true; return; }
      if (visitedC.has(n)) return;
      visiting.add(n);
      for (const s of (succ[n] || [])) detectCycle(s);
      visiting.delete(n);
      visitedC.add(n);
    }
    for (const n of nodeSet) if (!visitedC.has(n)) detectCycle(n);
  }

  return {
    nodeCount, edgeCount, labelCount, maxChainDepth,
    hasSubgraphs, subgraphDepth: maxSubDepth, hasFeedback,
    isPureChain, isDense, labelRatio
  };
}

export function makeDecision(analysis) {
  const { nodeCount, maxChainDepth, hasSubgraphs, subgraphDepth, hasFeedback, isPureChain, isDense, labelRatio, labelCount, edgeCount } = analysis;

  let orient = 'td';
  let columns = 1;
  let renderer = 'mermaid';
  let warning = null;

  if (hasSubgraphs) {
    columns = 1;
    if (nodeCount > 30) warning = `Large subgraph diagram — consider splitting`;
  } else if (nodeCount > 15 || edgeCount > 20) {
    columns = Math.min(5, Math.max(3, Math.ceil(nodeCount / 4)));
    warning = `Large diagram (${nodeCount}n ${edgeCount}e) — consider rewriting`;
  } else if (labelRatio > 0.5 && labelCount > 0) {
    columns = 1;
    if (nodeCount > 12) warning = `Large labeled diagram (${nodeCount}n) — consider rewriting`;
  } else if (isPureChain && hasFeedback && maxChainDepth >= 5) {
    columns = Math.min(4, Math.max(3, Math.ceil(nodeCount / 2)));
  } else if (isPureChain) {
    if (nodeCount <= 4) columns = 1;
    else if (nodeCount <= 7) columns = 3;
    else columns = Math.min(5, Math.ceil(nodeCount / 2));
  } else if (isDense && nodeCount >= 8) {
    columns = 3;
    if (nodeCount >= 12) warning = `Dense diagram (${nodeCount}n ${edgeCount}e) — consider rewriting`;
  }

  return { renderer, orientation: orient, columns, warning };
}

function parseEdge(line, currentSubgraph) {
  const parts = line.split('->');
  if (parts.length < 2) return null;
  const edges = [];
  for (let i = 0; i < parts.length - 1; i++) {
    const from = parts[i].trim();
    const toPart = parts[i + 1].trim();
    let to, label = null;
    let m = toPart.match(/^(\S+(?:\.\S+)*)\s*:\s*"([^"]*)"\s*$/);
    if (m) { to = m[1]; label = m[2]; }
    else {
      m = toPart.match(/^(\S+(?:\.\S+)*)\s*:\s+(\S+)\s*$/);
      if (m) { to = m[1]; label = m[2]; }
      else { to = toPart; }
    }
    let rf = from, rt = to;
    if (currentSubgraph) {
      if (!from.includes('.')) rf = `${currentSubgraph}.${from}`;
      if (!to.includes('.')) rt = `${currentSubgraph}.${to}`;
    }
    edges.push({ from: rf, to: rt, label });
  }
  return edges;
}

function ensureNode(fullName, subgraphs) {
  const parts = fullName.split('.');
  if (parts.length === 2 && subgraphs[parts[0]]) return fullName;
  if (parts.length === 2 && !subgraphs[parts[0]]) return null;
  return fullName;
}

export function d2ToMermaid(d2Source, directives = {}) {
  const orient = (directives.orientation || 'td').toUpperCase();
  if (orient !== 'LR' && orient !== 'TD') return null;

  const lines = d2Source.split('\n');
  let currentSubgraph = null;
  const subgraphs = {};
  const nodeLabels = {};
  const edges = [];
  const topNodes = new Set();
  let detectedSubgraphs = false;
  let hasNestedSubgraphs = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (/^(direction|shape|style|layout)\b/.test(line)) continue;

    const subStart = line.match(/^(\S[\w\s-]*\w)\s*:\s*\{$/);
    if (subStart) {
      if (currentSubgraph !== null) hasNestedSubgraphs = true;
      currentSubgraph = subStart[1];
      detectedSubgraphs = true;
      subgraphs[currentSubgraph] = { name: currentSubgraph, nodes: [] };
      continue;
    }

    if (line === '}') {
      currentSubgraph = null;
      continue;
    }

    if (currentSubgraph !== null) {
      const subEdge = parseEdge(line, currentSubgraph);
      if (subEdge) { edges.push(...subEdge); continue; }

      const nodeMatch = line.match(/^(\S+)(?:\s*:\s*(?:"([^"]*)"|(\S+)))?\s*$/);
      if (nodeMatch) {
        const nodeName = nodeMatch[1];
        if (nodeName === 'direction' || nodeName === 'shape' || nodeName === 'style') continue;
        const label = nodeMatch[2] || nodeMatch[3] || nodeName;
        const fullName = `${currentSubgraph}.${nodeName}`;
        nodeLabels[fullName] = label;
        subgraphs[currentSubgraph].nodes.push(fullName);
        continue;
      }
      continue;
    }

    const topEdge = parseEdge(line, null);
    if (topEdge) { edges.push(...topEdge); continue; }

    const topNodeLabel = line.match(/^(\S+)\s*:\s*"([^"]*)"\s*$/);
    if (topNodeLabel && !subgraphs[topNodeLabel[1]]) {
      nodeLabels[topNodeLabel[1]] = topNodeLabel[2];
      topNodes.add(topNodeLabel[1]);
      continue;
    }

    const topNodeUL = line.match(/^(\S+)\s*:\s+(\S+)\s*$/);
    if (topNodeUL && !subgraphs[topNodeUL[1]]) {
      nodeLabels[topNodeUL[1]] = topNodeUL[2];
      topNodes.add(topNodeUL[1]);
      continue;
    }

    if (/^\S+$/.test(line) && !subgraphs[line]) {
      topNodes.add(line);
    }
  }

  if (hasNestedSubgraphs) return null;

  const allNodes = new Set();
  for (const e of edges) {
    const fn = ensureNode(e.from, subgraphs);
    const tn = ensureNode(e.to, subgraphs);
    if (fn) allNodes.add(fn);
    if (tn) allNodes.add(tn);
  }
  for (const sg of Object.values(subgraphs)) {
    for (const n of sg.nodes) allNodes.add(n);
  }
  for (const n of topNodes) allNodes.add(n);

  if (allNodes.size === 0) return null;

  const columns = directives.columns || 1;
  const useSnake = columns >= 2 && !detectedSubgraphs;

  const indeg = {}; const outdeg = {};
  for (const n of allNodes) { indeg[n] = 0; outdeg[n] = 0; }
  for (const e of edges) {
    if (e.from && allNodes.has(e.from) && e.to && allNodes.has(e.to)) {
      outdeg[e.from] = (outdeg[e.from] || 0) + 1;
      indeg[e.to] = (indeg[e.to] || 0) + 1;
    }
  }
  let branchNodes = 0, chainOk = true, roots = 0, leaves = 0;
  for (const n of allNodes) {
    if ((indeg[n] || 0) === 0) roots++;
    if ((outdeg[n] || 0) === 0) leaves++;
    if ((indeg[n] || 0) > 1 || (outdeg[n] || 0) > 1) branchNodes++;
    if ((indeg[n] || 0) > 2 || (outdeg[n] || 0) > 2) chainOk = false;
  }
  const isChainish = chainOk && branchNodes <= Math.ceil(allNodes.size / 4) && roots <= 1 && leaves <= 2;

  const idMap = {};
  let idCounter = 0;
  for (const n of allNodes) idMap[n] = `N${idCounter++}`;

  if (useSnake && isChainish) {
    return generateSnake(edges, nodeLabels, idMap, columns, orient);
  }

  let mmd = `flowchart ${orient}\n`;

  if (detectedSubgraphs) {
    for (const [, sg] of Object.entries(subgraphs)) {
      mmd += `  subgraph ${sg.name}\n    direction LR\n`;
      for (const n of sg.nodes) {
        const display = (nodeLabels[n] || n.split('.').pop()).replace(/"/g, '#quot;');
        mmd += `    ${idMap[n]}["${display}"]\n`;
      }
      mmd += `  end\n`;
    }
  }

  const subgraphNodes = new Set();
  for (const sg of Object.values(subgraphs)) {
    for (const n of sg.nodes) subgraphNodes.add(n);
  }
  for (const n of allNodes) {
    if (!subgraphNodes.has(n)) {
      const display = (nodeLabels[n] || n).replace(/"/g, '#quot;');
      mmd += `  ${idMap[n]}["${display}"]\n`;
    }
  }

  for (const e of edges) {
    const fn = ensureNode(e.from, subgraphs);
    const tn = ensureNode(e.to, subgraphs);
    const fi = fn ? idMap[fn] : null;
    const ti = tn ? idMap[tn] : null;
    if (!fi || !ti) continue;
    if (e.label) {
      mmd += `  ${fi} -->|"${e.label.replace(/"/g, '#quot;')}"| ${ti}\n`;
    } else {
      mmd += `  ${fi} --> ${ti}\n`;
    }
  }

  const content = mmd.slice(`flowchart ${orient}\n`.length).trim();
  if (!content) return null;
  return `<div class="mermaid">\n${mmd}\n</div>\n`;
}

function generateSnake(edges, nodeLabels, idMap, columns, orient) {
  const visited = new Set();
  const order = [];
  const fromSet = new Set(edges.map(e => e.from));
  const toSet = new Set(edges.map(e => e.to));
  let current = null;
  for (const n of fromSet) { if (!toSet.has(n)) { current = n; break; } }
  if (!current) current = edges[0].from;

  const succ = {};
  const labelMap = {};
  const emittedEdges = new Set();
  for (const e of edges) {
    (succ[e.from] = succ[e.from] || []).push(e.to);
    if (e.label) labelMap[`${e.from}->${e.to}`] = e.label;
  }

  while (current && !visited.has(current)) {
    visited.add(current);
    order.push(current);
    current = succ[current] && succ[current].length > 0 ? succ[current][0] : null;
  }

  if (order.length === 0) {
    for (const e of edges) {
      if (!visited.has(e.from)) { visited.add(e.from); order.push(e.from); }
      if (!visited.has(e.to)) { visited.add(e.to); order.push(e.to); }
    }
  }

  const rows = [];
  for (let i = 0; i < order.length; i += columns) {
    rows.push(order.slice(i, i + columns));
  }

  let mmd = `flowchart TD\n`;

  for (let r = 0; r < rows.length; r++) {
    if (rows[r].length > 1) {
      mmd += `  subgraph row${r}[" "]\n    direction LR\n`;
      for (const n of rows[r]) {
        const display = (nodeLabels[n] || n).replace(/"/g, '#quot;');
        mmd += `    ${idMap[n]}["${display}"]\n`;
      }
      for (let i = 0; i < rows[r].length - 1; i++) {
        const from = rows[r][i], to = rows[r][i + 1];
        emittedEdges.add(`${from}->${to}`);
        const lab = labelMap[`${from}->${to}`];
        if (lab) mmd += `    ${idMap[from]} -->|"${lab.replace(/"/g, '#quot;')}"| ${idMap[to]}\n`;
        else mmd += `    ${idMap[from]} --> ${idMap[to]}\n`;
      }
      mmd += `  end\n`;
    } else {
      mmd += `  ${idMap[rows[r][0]]}["${(nodeLabels[rows[r][0]] || rows[r][0]).replace(/"/g, '#quot;')}"]\n`;
    }
    if (r < rows.length - 1) {
      const last = rows[r][rows[r].length - 1];
      const next = rows[r + 1][0];
      emittedEdges.add(`${last}->${next}`);
      const lab = labelMap[`${last}->${next}`];
      if (lab) mmd += `  ${idMap[last]} -->|"${lab.replace(/"/g, '#quot;')}"| ${idMap[next]}\n`;
      else mmd += `  ${idMap[last]} --> ${idMap[next]}\n`;
    }
  }

  // Emit any remaining edges (feedback, cross-connections not in chain order)
  for (const e of edges) {
    const key = `${e.from}->${e.to}`;
    if (!emittedEdges.has(key)) {
      const fi = idMap[e.from], ti = idMap[e.to];
      if (fi && ti) {
        if (e.label) mmd += `  ${fi} -->|"${e.label.replace(/"/g, '#quot;')}"| ${ti}\n`;
        else mmd += `  ${fi} --> ${ti}\n`;
      }
    }
  }

  for (let r = 0; r < rows.length; r++) {
    if (rows[r].length > 1) mmd += `  style row${r} fill:none,stroke:none\n`;
  }

  return `<div class="mermaid">\n${mmd}\n</div>\n`;
}

export function autoconfigure(d2Source) {
  const analysis = analyzeBlock(d2Source);
  return { ...makeDecision(analysis), _analysis: analysis };
}
