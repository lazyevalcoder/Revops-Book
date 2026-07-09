import { readFileSync } from 'fs';

const html = readFileSync('D:\\RevOps Book\\deepseek pdf\\ch01-introduction-to-revenue-operations.html', 'utf-8');

console.log('Has chapter in header:', html.includes('Chapter 1'));
console.log('');

// Extract CSS block
const cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const css = cssMatch ? cssMatch[1] : '';

function checkCSS(selector, prop) {
  // Find the selector block and extract property
  const blockRegex = new RegExp(selector + '\\s*\\{([^}]+)\\}', 'i');
  const blockMatch = css.match(blockRegex);
  if (!blockMatch) return `${selector}: NOT FOUND`;
  const block = blockMatch[1];
  const propRegex = new RegExp(prop + '\\s*:\\s*([^;]+)', 'i');
  const propMatch = block.match(propRegex);
  return propMatch ? propMatch[1].trim() : `${prop}: NOT FOUND IN BLOCK`;
}

console.log('h1 font-size:', checkCSS('h1', 'font-size'));
console.log('h2 font-size:', checkCSS('h2', 'font-size'));
console.log('h3 font-size:', checkCSS('h3', 'font-size'));
console.log('h4 font-size:', checkCSS('h4', 'font-size'));
console.log('');
console.log('h2 page-break-after:', checkCSS('h2', 'page-break-after'));
console.log('h3 page-break-after:', checkCSS('h3', 'page-break-after'));
console.log('h4 page-break-after:', checkCSS('h4', 'page-break-after'));
console.log('');
console.log('Has @page:first:', css.includes('@page:first'));
console.log('@page:first margin-top:', checkCSS('@page\\:first', 'margin-top'));
console.log('');
console.log('Header in HTML:', html.includes('header'));
