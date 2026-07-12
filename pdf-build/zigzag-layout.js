// Converts simple d2 entity-relationship diagrams to readable text trees
// Applies when a d2 block has edge labels and a tree/branching structure

export function tryZigzag(d2Source) {
  const lines = d2Source.split('\n');
  const edges = [];
  const nodeLabels = {};
  let hasSubgraph = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (/^\s*(direction|shape|style|layout)\b/.test(line)) continue;
    if (/^\s*\w+\s*:\s*\{/.test(line)) { hasSubgraph = true; continue; }

    const edgeMatch = line.match(/^\s*(\S+)\s*->\s*(\S+)\s*:\s*"([^"]*)"\s*$/);
    if (edgeMatch) {
      edges.push({ from: edgeMatch[1], to: edgeMatch[2], label: edgeMatch[3] });
      continue;
    }

    const edgeNoLabel = line.match(/^\s*(\S+)\s*->\s*(\S+)\s*$/);
    if (edgeNoLabel) {
      edges.push({ from: edgeNoLabel[1], to: edgeNoLabel[2], label: null });
      continue;
    }

    const nodeMatch = line.match(/^\s*(\S+)\s*:\s*"([^"]*)"\s*$/);
    if (nodeMatch) {
      nodeLabels[nodeMatch[1]] = nodeMatch[2];
    }
  }

  if (hasSubgraph) return null;

  const labeledEdges = edges.filter(e => e.label);
  if (labeledEdges.length === 0) return null;

  // Build adjacency and incoming counts
  const children = {};
  const incoming = {};
  const allNodes = new Set();

  for (const e of edges) {
    allNodes.add(e.from);
    allNodes.add(e.to);
    if (!children[e.from]) children[e.from] = [];
    children[e.from].push({ node: e.to, label: e.label });
    if (!incoming[e.to]) incoming[e.to] = 0;
    incoming[e.to]++;
    if (!incoming[e.from]) incoming[e.from] = 0;
  }

  const roots = [];
  for (const node of allNodes) {
    if (!incoming[node] || incoming[node] === 0) {
      roots.push(node);
    }
  }
  if (roots.length === 0) {
    const first = allNodes.values().next().value;
    if (first) roots.push(first);
  }

  const visited = new Set();
  const outLines = [];

  function display(node) {
    return nodeLabels[node] || node;
  }

  function walk(node, prefix) {
    if (visited.has(node)) return;
    visited.add(node);
    const nodeEdges = children[node] || [];
    if (nodeEdges.length === 0) return;

    for (let i = 0; i < nodeEdges.length; i++) {
      const { node: child, label } = nodeEdges[i];
      const isLast = i === nodeEdges.length - 1;
      const conn = isLast ? '└ ' : '├ ';
      const lab = label ? `${label}: ` : '';
      outLines.push(`${prefix}${conn}${lab}${display(child)}`);
      walk(child, prefix + (isLast ? '  ' : '│ '));
    }
  }

  for (let i = 0; i < roots.length; i++) {
    if (i > 0) outLines.push('');
    outLines.push(display(roots[i]));
    walk(roots[i], '');
  }

  if (outLines.length === 0) return null;

  const text = outLines.join('\n');
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<pre><code class="language-text">${esc}</code></pre>\n`;
}
