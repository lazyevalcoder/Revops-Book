import { readFileSync } from 'fs';

const html = readFileSync('D:\\RevOps Book\\deepseek pdf\\ch01-introduction-to-revenue-operations.html', 'utf-8');

// Extract d2 SVGs dimensions
const regex = /<div class="d2-diagram"><svg[^>]*?viewBox="([^"]+)"[^>]*?><svg[^>]*?width="(\d+)" height="(\d+)"/g;
const svgs = [...html.matchAll(regex)];
svgs.forEach((m, i) => {
  const [vbW, vbH] = m[1].split(/ /).pop().split(/ /);
  const iw = parseInt(m[2]), ih = parseInt(m[3]);
  console.log(`Diagram ${i+1}: viewBox=${m[1]} intrinsic=${m[2]}x${m[3]}`);
});

// Check for corruption
console.log('Has <pre><code> tags:', html.includes('<pre><code'));
console.log('Has D2_BLOCK placeholders:', html.includes('D2_BLOCK_'));
console.log('HTML file size:', (html.length/1024).toFixed(1) + 'KB');
