function resolveD2Path(str) {
  const parts = [];
  let i = 0;
  while (i < str.length) {
    if (str[i] === '"') {
      const end = str.indexOf('"', i + 1);
      if (end === -1) break;
      parts.push(str.slice(i + 1, end));
      i = end + 1;
    } else if (str[i] === '.') {
      i++;
    } else if (str[i] === ' ') {
      i++;
    } else {
      const dot = str.indexOf('.', i);
      const quote = str.indexOf('"', i);
      const end = dot === -1 ? (quote === -1 ? str.length : quote) : (quote === -1 ? dot : Math.min(dot, quote));
      parts.push(str.slice(i, end));
      i = end;
    }
  }
  return parts;
}

function idFromPath(str) {
  return resolveD2Path(str).join('.');
}

function parseEdge(line, currentSubgraph) {
  const parts = line.split('->');
  if (parts.length < 2) return null;
  const edges = [];
  for (let i = 0; i < parts.length - 1; i++) {
    const fromRaw = parts[i].trim();
    const toPart = parts[i + 1].trim();
    let toRaw, label = null;
    const ql = toPart.match(/^(.+?)\s*:\s*"([^"]*)"\s*$/);
    if (ql) { toRaw = ql[1].trim(); label = ql[2]; }
    else {
      const ul = toPart.match(/^(.+?)\s*:\s+(\S+)\s*$/);
      if (ul) { toRaw = ul[1].trim(); label = ul[2]; }
      else { toRaw = toPart.trim(); }
    }
    let from = idFromPath(fromRaw);
    let to = idFromPath(toRaw);
    if (currentSubgraph) {
      if (!from.includes('.')) from = `${currentSubgraph}.${from}`;
      if (!to.includes('.')) to = `${currentSubgraph}.${to}`;
    }
    edges.push({ from, to, label });
  }
  return edges;
}

export function analyzeBlock(d2Source) {
  const lines = d2Source.split('\n');
  const edges = [];
  const subgraphNames = [];
  const subgraphNodeCounts = {};
  let currentSubgraph = null;
  let subgraphDepth = 0;
  let maxSubDepth = 0;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (/^(direction|shape|style|layout)\b/.test(line)) continue;

    const subStart = line.match(/^(\S[\w\s-]*\w)\s*:\s*\{$/);
    if (subStart) {
      if (currentSubgraph !== null) subgraphDepth++;
      maxSubDepth = Math.max(maxSubDepth, subgraphDepth);
      currentSubgraph = subStart[1];
      subgraphNames.push(currentSubgraph);
      subgraphNodeCounts[currentSubgraph] = 0;
      continue;
    }

    if (line === '}') {
      if (currentSubgraph) subgraphDepth = Math.max(0, subgraphDepth - 1);
      currentSubgraph = null;
      continue;
    }

    if (line.includes('->')) {
      const edgeLine = parseEdge(line, currentSubgraph);
      if (edgeLine) edges.push(...edgeLine);
    } else if (currentSubgraph) {
      const sq = line.match(/^"([^"]+)"\s*$/);
      if (sq) { subgraphNodeCounts[currentSubgraph] = (subgraphNodeCounts[currentSubgraph] || 0) + 1; continue; }
      const nm = line.match(/^(\S+)(?:\s*:\s*(?:"[^"]*"|\S+))?\s*$/);
      if (nm && !['direction','shape','style'].includes(nm[1])) {
        subgraphNodeCounts[currentSubgraph] = (subgraphNodeCounts[currentSubgraph] || 0) + 1;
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

  let chainViolations = 0;
  for (const n of nodeSet) {
    const out = (succ[n] || []).length;
    const ins = (pred[n] || []).length;
    if (out > 2 || ins > 2) { chainViolations = 999; break; }
    if (out > 1) chainViolations += (out - 1);
    if (ins > 1) chainViolations += (ins - 1);
    if (out === 0 && ins === 0) { chainViolations = 999; break; }
  }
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

  // Cross-subgraph edge analysis
  const hasSubgraphs = subgraphNames.length > 0;
  let crossEdges = 0;
  for (const e of edges) {
    const fs = e.from.split('.');
    const ts = e.to.split('.');
    if (fs.length >= 2 && ts.length >= 2 && fs[0] !== ts[0]) crossEdges++;
  }
  let maxSubgraphNodeCount = 0;
  for (const c of Object.values(subgraphNodeCounts)) maxSubgraphNodeCount = Math.max(maxSubgraphNodeCount, c);

  return {
    nodeCount, edgeCount, labelCount, maxChainDepth,
    hasSubgraphs, subgraphDepth: maxSubDepth, hasFeedback,
    isPureChain, isDense, labelRatio,
    subgraphCount: subgraphNames.length,
    maxSubgraphNodeCount,
    crossEdges
  };
}

export function makeDecision(analysis) {
  const {
    nodeCount, edgeCount, labelCount, maxChainDepth,
    hasSubgraphs, subgraphDepth, hasFeedback,
    isPureChain, isDense, labelRatio,
    subgraphCount, maxSubgraphNodeCount, crossEdges
  } = analysis;

  let orient = 'td';
  let columns = 1;
  let layout = 'flowchart';
  let subgraphDir = 'TD';
  let warning = null;

  if (hasSubgraphs) {
    columns = 1;
    // If most edges cross subgraphs and counts are small, flow left→right
    if (crossEdges >= 2 && subgraphCount <= 4 && nodeCount <= 20) {
      orient = 'lr';
      subgraphDir = 'TD';
    } else {
      orient = 'td';
      subgraphDir = maxSubgraphNodeCount > 3 ? 'TD' : 'LR';
    }
    if (nodeCount > 30) warning = `Large subgraph diagram — consider splitting`;
  } else if (labelRatio > 0.5 && labelCount > 0) {
    columns = 1;
    if (nodeCount > 12) warning = `Large labeled diagram (${nodeCount}n) — consider rewriting`;
  } else if (isPureChain && labelCount > 0) {
    if (hasFeedback) {
      columns = 1;
      layout = 'flowchart';
    } else {
      columns = Math.min(4, Math.max(2, Math.ceil(nodeCount / 2)));
      layout = 'flowchart';
    }
    if (nodeCount >= 8 && hasFeedback) warning = `Long chain with feedback — consider simplifying`;
  } else if (isPureChain && labelCount === 0) {
    layout = 'block-beta';
    if (nodeCount <= 3) { columns = 1; layout = 'flowchart'; }
    else if (nodeCount <= 5) columns = 3;
    else if (nodeCount <= 7) columns = 4;
    else { columns = Math.min(5, Math.ceil(nodeCount / 2)); warning = `Long unlabeled chain — consider splitting steps`; }
  } else if (nodeCount > 15 || edgeCount > 20) {
    columns = Math.min(5, Math.max(3, Math.ceil(nodeCount / 4)));
    layout = 'flowchart';
    warning = `Large diagram (${nodeCount}n ${edgeCount}e) — consider rewriting`;
  } else {
    columns = 1;
    layout = 'flowchart';
  }

  return { renderer: 'mermaid', orientation: orient, columns, warning, layout, subgraphDir };
}

function ensureNode(fullName, subgraphs) {
  const parts = fullName.split('.');
  if (parts.length === 2 && subgraphs[parts[0]]) return fullName;
  if (parts.length === 2 && !subgraphs[parts[0]]) return null;
  return fullName;
}

function generateSnake(edges, nodeLabels, idMap, columns, orient, labelMap) {
  const visited = new Set();
  const order = [];
  const fromSet = new Set(edges.map(e => e.from));
  const toSet = new Set(edges.map(e => e.to));
  let current = null;
  for (const n of fromSet) { if (!toSet.has(n)) { current = n; break; } }
  if (!current) current = edges[0].from;

  const succ = {};
  const emittedEdges = new Set();
  for (const e of edges) {
    (succ[e.from] = succ[e.from] || []).push(e.to);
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

function d2ToBlockBeta(edges, nodeLabels, columns) {
  if (edges.length === 0) return null;

  const nodeSet = new Set();
  for (const e of edges) { nodeSet.add(e.from); nodeSet.add(e.to); }

  const order = [];
  const fromSet = new Set(edges.map(e => e.from));
  const toSet = new Set(edges.map(e => e.to));
  let current = null;
  for (const n of fromSet) { if (!toSet.has(n)) { current = n; break; } }
  if (!current) current = edges[0].from;

  const succ = {};
  const labelMap = {};
  for (const e of edges) {
    (succ[e.from] = succ[e.from] || []).push(e.to);
    if (e.label) labelMap[`${e.from}->${e.to}`] = e.label;
  }

  const visited = new Set();
  while (current && !visited.has(current)) {
    visited.add(current);
    order.push(current);
    current = succ[current] && succ[current].length > 0 ? succ[current][0] : null;
  }
  for (const n of nodeSet) {
    if (!visited.has(n)) order.push(n);
  }

  const idMap = {};
  let idc = 0;
  for (const n of nodeSet) idMap[n] = `N${idc++}`;

  const rows = [];
  for (let i = 0; i < order.length; i += columns) {
    rows.push(order.slice(i, i + columns));
  }

  let mmd = `block-beta\n  columns ${columns}\n`;
  for (const row of rows) {
    const cells = [];
    for (const n of row) {
      const display = (nodeLabels[n] || n).replace(/"/g, '#quot;');
      cells.push(`${idMap[n]}["${display}"]`);
    }
    while (cells.length < columns) cells.push('space');
    mmd += `  ${cells.join(' ')}\n`;
  }

  mmd += '\n';
  for (const e of edges) {
    const fi = idMap[e.from], ti = idMap[e.to];
    if (!fi || !ti) continue;
    if (e.label) {
      mmd += `  ${fi} -- "${e.label.replace(/"/g, '#quot;')}" --> ${ti}\n`;
    } else {
      mmd += `  ${fi} --> ${ti}\n`;
    }
  }

  const content = mmd.slice(`block-beta\n  columns ${columns}\n`.length).trim();
  if (!content) return null;
  return `<div class="mermaid">\n${mmd}\n</div>\n`;
}

export function textTreeToMermaid(text) {
  if (!text) return null;
  const treeChars = /[├└│─]/;
  if (!treeChars.test(text)) return null;
  const lines = text.split('\n');
  let nodeCounter = 0;
  let mmd = 'flowchart TD\n';

  function addNode(label) {
    const id = `N${nodeCounter++}`;
    const clean = label.trim();
    mmd += `  ${id}["${clean.replace(/"/g, '#quot;')}"]\n`;
    return id;
  }

  const stack = [];
  for (const raw of lines) {
    const trimmed = raw.trimEnd();
    const depth = (trimmed.match(/[│├└]/g) || []).length;
    const content = trimmed.replace(/[├└│]/g, '').replace(/─+$/, '').trim();
    if (!content) continue;

    const segments = content.split(/─{2,}/).map(s => s.trim()).filter(s => s);
    if (segments.length === 0) continue;

    const segIds = segments.map(s => addNode(s));
    for (let i = 0; i < segIds.length - 1; i++) {
      mmd += `  ${segIds[i]} --> ${segIds[i + 1]}\n`;
    }

    while (stack.length > depth) stack.pop();
    if (stack.length > 0 && stack[stack.length - 1] !== segIds[0]) {
      mmd += `  ${stack[stack.length - 1]} --> ${segIds[0]}\n`;
    }
    stack[depth] = segIds[segIds.length - 1];
    stack.length = depth + 1;
  }

  if (nodeCounter === 0) return null;
  return `<div class="mermaid">\n${mmd}\n</div>\n`;
}

export function d2ToMermaid(d2Source, directives = {}) {
  const orient = (directives.orientation || 'td').toUpperCase();
  if (orient !== 'LR' && orient !== 'TD') return null;
  const subgraphDir = (directives.subgraphDir || 'TD').toUpperCase();
  const layout = directives.layout || 'flowchart';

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

    const subStart = line.match(/^(.+?)\s*:\s*\{$/);
    if (subStart) {
      const name = subStart[1].trim();
      if (currentSubgraph !== null) hasNestedSubgraphs = true;
      currentSubgraph = name;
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

      const qm = line.match(/^"([^"]+)"\s*$/);
      if (qm) {
        const nodeName = qm[1];
        const fullName = `${currentSubgraph}.${nodeName}`;
        nodeLabels[fullName] = nodeName;
        subgraphs[currentSubgraph].nodes.push(fullName);
        continue;
      }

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

    const tq = line.match(/^(\S+)\s*:\s*"([^"]*)"\s*$/);
    if (tq && !subgraphs[tq[1]]) {
      nodeLabels[tq[1]] = tq[2];
      topNodes.add(tq[1]);
      continue;
    }

    const tu = line.match(/^(\S+)\s*:\s+(\S+)\s*$/);
    if (tu && !subgraphs[tu[1]]) {
      nodeLabels[tu[1]] = tu[2];
      topNodes.add(tu[1]);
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

  const idMap = {};
  let idCounter = 0;
  for (const n of allNodes) idMap[n] = `N${idCounter++}`;

  const labelMap = {};
  for (const e of edges) {
    if (e.label) labelMap[`${e.from}->${e.to}`] = e.label;
  }

  if (layout === 'block-beta' && !detectedSubgraphs) {
    const result = d2ToBlockBeta(edges, nodeLabels, columns);
    if (result) return result;
  }

  const useSnake = columns >= 2 && !detectedSubgraphs;

  let isChainish = false;
  if (useSnake) {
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
    isChainish = chainOk && branchNodes <= Math.ceil(allNodes.size / 4) && roots <= 1 && leaves <= 2;
    if (isChainish) return generateSnake(edges, nodeLabels, idMap, columns, orient, labelMap);
  }

  let mmd = `flowchart ${orient}\n`;

  if (detectedSubgraphs) {
    for (const [, sg] of Object.entries(subgraphs)) {
      mmd += `  subgraph ${sg.name}\n    direction ${subgraphDir}\n`;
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

export function autoconfigure(d2Source) {
  const analysis = analyzeBlock(d2Source);
  return { ...makeDecision(analysis), _analysis: analysis };
}
