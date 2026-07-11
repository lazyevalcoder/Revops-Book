import { readFileSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

const CHAPTERS_DIR = resolve('D:\\RevOps Book\\Deepseek-pdf');
const files = readdirSync(CHAPTERS_DIR)
  .filter(f => f.match(/^ch\d+.*\.md$/))
  .sort();

let errors = [];
let warnings = [];

function check(ok, msg) {
  if (!ok) errors.push(msg);
  return ok;
}

function warn(ok, msg) {
  if (!ok) warnings.push(msg);
  return ok;
}

for (const file of files) {
  const path = join(CHAPTERS_DIR, file);
  const content = readFileSync(path, 'utf-8');
  const lines = content.split(/\r?\n/);

  // 1. No leftover ```d2 blocks (should all be ```mermaid now)
  const d2Blocks = content.match(/```d2/g);
  check(!d2Blocks, `${file}: ${d2Blocks ? d2Blocks.length : 0} leftover \`\`\`d2 blocks (expected 0)`);

  // 2. Setext heading check: non-empty, non-heading line followed by ---
  for (let i = 0; i < lines.length - 1; i++) {
    const line = lines[i].trim();
    const next = lines[i + 1].trim();
    if (
      line &&
      !line.startsWith('#') &&
      !line.startsWith('---') &&
      !line.startsWith('```') &&
      next === '---' &&
      !line.startsWith('[') // placeholder comment
    ) {
      check(false, `${file}:${i + 1} setext heading risk — "${line.substring(0, 50)}" followed by ---`);
    }
  }

  // 3. Assessment at position 8
  // Look for ### N. Assessment or ## Y.N Assessment patterns
  const assessmentMatches = [...content.matchAll(/^#{1,3}\s+\d+(\.\d+)?\.?\s+Assessment/gm)];
  for (const m of assessmentMatches) {
    const lineNum = content.substring(0, m.index).split('\n').length;
    // Extract section number: "### 8. Assessment" -> 8, "## 23.8 Assessment" -> 23.8
    const numStr = m[0].match(/\d+(\.\d+)?/)[0];
    const num = parseFloat(numStr);
    // Check if it's at position 8 (or chapter.8)
    const atPosition8 = num === 8 || num.toString().endsWith('.8');
    check(atPosition8, `${file}:${lineNum} Assessment at position ${num} instead of 8`);
  }

  // 4. MCQ options have `- ` prefix
  // Check for lines starting with optional whitespace then a single letter+)
  const mcqLines = [...content.matchAll(/^   [a-e]\) .+/gm)];
  for (const m of mcqLines) {
    const lineNum = content.substring(0, m.index).split('\n').length;
    check(false, `${file}:${lineNum} MCQ option "${m[0].trim()}" missing '- ' prefix (should be "   - a)")`);
  }

  // 5. Long d2 chains (>5 nodes in direction: right)
  const fullD2Blocks = content.match(/```d2[\s\S]*?```/g) || [];
  for (const block of fullD2Blocks) {
    const blockStart = content.indexOf(block);
    const lineNum = content.substring(0, blockStart).split('\n').length;
    if (block.includes('direction: right')) {
      // Find chain lines: `Node -> Node -> Node`
      const chainLines = block.split('\n').filter(l => l.includes('->') && !l.includes('direction:') && !l.startsWith('//'));
      for (const cl of chainLines) {
        const nodes = cl.split('->').map(n => n.trim()).filter(n => n);
        if (nodes.length > 5) {
          warn(false, `${file}:${lineNum} d2 chain has ${nodes.length} nodes in a row (consider splitting ≤5)`);
        }
      }
    }
  }

  // 6. ER diagrams with too many entities
  for (const block of fullD2Blocks) {
    const blockStart = content.indexOf(block);
    const lineNum = content.substring(0, blockStart).split('\n').length;
    // d2 ER diagrams typically have multiple entity definitions
    const entityLines = block.split('\n').filter(l => l.includes(':') && !l.includes('->') && !l.includes('direction:') && !l.startsWith('//') && !l.startsWith('style') && !l.startsWith('  '));
    if (entityLines.length > 6) {
      warn(false, `${file}:${lineNum} d2 block has ${entityLines.length} entities (consider splitting >6)`);
    }
  }

  // 7. Blank line before --- dividers
  // Check every --- line has a blank line before it (or is at file start)
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      const prevLine = lines[i - 1].trim();
      if (prevLine !== '' && !prevLine.startsWith('[') && !prevLine.startsWith('#')) {
        warn(false, `${file}:${i + 1} no blank line before --- divider (non-critical)`);
      }
    }
  }

  // 8. Em dashes (—) outside code blocks
  let inCodeBlock = false;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (!inCodeBlock && lines[i].includes('—')) {
      warn(false, `${file}:${i + 1} em dash (—) found outside code block`);
    }
  }
}

// Summary
console.log('\n========================================');
console.log('PDF Pre-flight Check Results');
console.log('========================================\n');

if (errors.length === 0) {
  console.log('✓ No errors found');
} else {
  console.log(`✗ ${errors.length} error(s) found:\n`);
  for (const e of errors) console.log(`  ERROR: ${e}`);
}

if (warnings.length === 0) {
  console.log('\n✓ No warnings');
} else {
  console.log(`\n⚠ ${warnings.length} warning(s):\n`);
  for (const w of warnings) console.log(`  WARNING: ${w}`);
}

console.log(`\nChecked: ${files.length} files (${CHAPTERS_DIR})`);
process.exit(errors.length > 0 ? 1 : 0);
