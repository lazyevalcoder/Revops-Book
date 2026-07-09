import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { pathToFileURL } from 'url';
import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = resolve('D:\\RevOps Book\\deepseek pdf\\ch01-introduction-to-revenue-operations.html');
const fileUrl = pathToFileURL(htmlPath).href;

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
});

const page = await browser.newPage();
await page.setViewport({ width: 528, height: 900 });
await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

try {
  await page.waitForFunction(() => {
    const divs = document.querySelectorAll('.mermaid');
    if (divs.length === 0) return true;
    return Array.from(divs).every(d => d.querySelector('svg'));
  }, { timeout: 15000 });
} catch(e) {}

await new Promise(r => setTimeout(r, 2000));

// Get full SVGs for diagrams 3 (state) and 4 (ER)
const svgs = await page.evaluate(() => {
  const divs = document.querySelectorAll('.mermaid');
  return Array.from(divs).map(d => {
    const svg = d.querySelector('svg');
    if (!svg) return null;
    const clone = svg.cloneNode(true);
    return clone.outerHTML;
  });
});

// Save SVGs to inspect
svgs.forEach((svg, i) => {
  if (svg) {
    writeFileSync(`D:\\RevOps Book\\deepseek pdf\\ch01-svg-${i+1}.svg`, svg);
    // Get viewBox info
    const vb = svg.match(/viewBox="([^"]+)"/);
    console.log(`Diagram ${i+1} SVG viewBox: ${vb ? vb[1] : 'N/A'}`);
    // Count elements
    const entities = (svg.match(/class="entity"/g) || []).length;
    const rects = (svg.match(/<rect/g) || []).length;
    const texts = (svg.match(/<text/g) || []).length;
    console.log(`  rects: ${rects}, texts: ${texts}, entity classes: ${entities}`);
    
    // Get first few text elements to understand content
    const textMatches = [...svg.matchAll(/<text[^>]*>([^<]+)<\/text>/g)];
    console.log(`  first ${Math.min(5, textMatches.length)} texts:`);
    textMatches.slice(0, 5).forEach(t => console.log(`    "${t[1].trim()}"`));
  }
});

await browser.close();
