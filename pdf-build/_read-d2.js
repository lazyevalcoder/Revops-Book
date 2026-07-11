import { readFileSync } from 'fs';
import { resolve } from 'path';

const srcDir = resolve('D:\\RevOps Book\\Deepseek-pdf');
const files = ['ch01-introduction-to-revenue-operations.md', 'ch02-business-models-and-revenue-models.md'];

for (const f of files) {
  const content = readFileSync(resolve(srcDir, f), 'utf-8');
  const blocks = [...content.matchAll(/```d2\r?\n([\s\S]*?)```/g)];
  console.log('='.repeat(60));
  console.log(f.substring(0, 30));
  console.log('='.repeat(60));
  blocks.forEach((m, idx) => {
    const pos = content.substring(0, m.index).split('\n').length;
    console.log('--- Block ' + idx + ' (line ' + pos + ') ---');
    console.log(m[1]);
  });
}
