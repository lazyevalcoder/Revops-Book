import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { pathToFileURL, fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { marked } from 'marked';
import hljs from 'highlight.js';
import puppeteer from 'puppeteer-core';
import { tmpdir } from 'os';
import { randomBytes } from 'crypto';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const __dirname = dirname(fileURLToPath(import.meta.url));
const D2_PATH = resolve(__dirname, 'bin', 'd2.exe');

const CSS = `
@page {
  size: 7in 10in;
  margin-top: 0.9in;
  margin-bottom: 0.75in;
  margin-left: 0.75in;
  margin-right: 0.6in;
}
@page:first {
  margin-top: 0.75in;
}
* { box-sizing: border-box; }
body {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 10.5pt;
  line-height: 1.45;
  color: #1a1a1a;
  max-width: 5.5in;
  margin: 0 auto;
  padding: 0;
  orphans: 3;
  widows: 3;
}

h1 {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 20pt;
  font-weight: 700;
  color: #1B2A4A;
  margin-top: 28pt;
  margin-bottom: 14pt;
  text-align: center;
  letter-spacing: 0.5pt;
}
h2 {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 16pt;
  font-weight: 700;
  color: #1B2A4A;
  margin-top: 24pt;
  margin-bottom: 10pt;
  line-height: 1.2;
  page-break-after: avoid;
}
h3 {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 11.5pt;
  font-weight: 700;
  color: #1B2A4A;
  margin-top: 18pt;
  margin-bottom: 6pt;
  page-break-after: avoid;
}
h4 {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 10.5pt;
  font-weight: 700;
  font-variant: small-caps;
  color: #1B2A4A;
  margin-top: 12pt;
  margin-bottom: 4pt;
  page-break-after: avoid;
}
h5 {
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 9.5pt;
  font-weight: 700;
  color: #1B2A4A;
  margin-top: 10pt;
  margin-bottom: 4pt;
}
p { margin: 0 0 8pt 0; text-align: justify; }

strong { font-weight: 700; }
em { font-style: italic; }
a { color: #1B2A4A; text-decoration: underline; }

hr {
  display: none;
}

pre {
  background: #F5F5F5;
  border-left: 2pt solid #1B2A4A;
  padding: 8pt 10pt;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 8.5pt;
  line-height: 1.35;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
  margin: 8pt 0;
  border-radius: 0;
}
pre code {
  background: none;
  padding: 0;
  font-size: inherit;
  border: none;
}
code {
  font-family: Consolas, 'Courier New', monospace;
  font-size: 8.5pt;
  background: #F5F5F5;
  padding: 1pt 3pt;
  border-radius: 2pt;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8.5pt;
  line-height: 1.3;
  margin: 8pt 0;
  page-break-inside: avoid;
}
th {
  background: #1B2A4A;
  color: white;
  font-weight: 700;
  padding: 4pt 6pt;
  text-align: left;
}
td {
  padding: 3pt 6pt;
  border-bottom: 0.5pt solid #ddd;
  vertical-align: top;
}
tr:nth-child(even) td {
  background: #F8F8F8;
}

ul, ol {
  margin: 4pt 0 8pt 0;
  padding-left: 1.5em;
}
li { margin-bottom: 2pt; }

blockquote {
  border-left: 3pt solid #1B2A4A;
  margin: 12pt 0;
  padding: 6pt 12pt;
  font-style: italic;
  background: #F8F8F8;
}

img { max-width: 100%; height: auto; }

.d2-diagram {
  text-align: center;
  margin: 12pt 0;
}
.d2-diagram svg {
  max-width: 5.5in;
  height: auto;
}

.page-break {
  page-break-before: always;
}
`;

const renderer = {
  code({ text, lang, escaped }) {
    const langId = lang || '';
    try {
      if (langId && hljs.getLanguage(langId)) {
        const result = hljs.highlight(text, {
          language: langId,
          ignoreIllegals: true
        });
        return `<pre><code class="hljs language-${langId}">${result.value}</code></pre>\n`;
      }
    } catch (e) {}
    const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<pre><code class="language-${langId}">${esc}</code></pre>\n`;
  },

  heading({ text, depth, tokens }) {
    const level = depth;
    const id = text.toLowerCase().replace(/[^\w]+/g, '-').replace(/(^-|-$)/g, '');
    return `<h${level} id="${id}">${text}</h${level}>\n`;
  }
};

function compileD2(source) {
  const tmpDir = resolve(tmpdir(), `d2-${randomBytes(4).toString('hex')}`);
  mkdirSync(tmpDir, { recursive: true });
  const d2File = resolve(tmpDir, 'diagram.d2');
  const svgFile = resolve(tmpDir, 'diagram.svg');

  const layoutMatch = source.match(/^\/\/\s*layout:\s*(\S+)/m);
  const requestedLayout = layoutMatch ? layoutMatch[1] : 'elk';

  writeFileSync(d2File, source, 'utf-8');

  function tryLayout(layout) {
    const flag = layout === 'elk' ? '--layout elk' : `--layout elk --elk-algorithm=${layout}`;
    try {
      execSync(
        `"${D2_PATH}" "${d2File}" "${svgFile}" --theme 0 --pad 5 ${flag} --no-xml-tag`,
        { timeout: 30000, stdio: 'pipe' }
      );
      return { ok: true };
    } catch (e) {
      return { ok: false, err: e.stderr ? e.stderr.toString() : e.message };
    }
  }

  if (requestedLayout !== 'elk') {
    const result = tryLayout(requestedLayout);
    if (result.ok) {
      const svg = readFileSync(svgFile, 'utf-8');
      return `<div class="d2-diagram">${svg}</div>\n`;
    }
    console.warn(`layout "${requestedLayout}" failed, retrying with elk...`);
  }

  const elk = tryLayout('elk');
  if (elk.ok) {
    const svg = readFileSync(svgFile, 'utf-8');
    return `<div class="d2-diagram">${svg}</div>\n`;
  }

  const errMsg = elk.err;
  console.error('d2 compile error:', errMsg);
  const esc = source.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<pre><code class="language-d2">${esc}</code></pre>\n`;
}

async function addPageNumbers(pdfPath, startNumber) {
  const pdfBytes = readFileSync(pdfPath);
  const doc = await PDFDocument.load(pdfBytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const w = page.getWidth();
    page.drawText(String(startNumber + i), {
      x: w - 50,
      y: 28,
      size: 9,
      font,
      color: rgb(0.4, 0.4, 0.4),
    });
  }

  writeFileSync(pdfPath, await doc.save());
  console.log(`Page numbers added (starting at ${startNumber})`);
}

async function main() {
  const args = process.argv.slice(2);
  const pageStartIdx = args.indexOf('--page-start');
  let pageStart = 1;
  let inputPath, outputPath;
  if (pageStartIdx !== -1 && args.length > pageStartIdx + 1) {
    pageStart = parseInt(args[pageStartIdx + 1], 10);
    args.splice(pageStartIdx, 2);
  }
  inputPath = args[0];
  outputPath = args[1];

  if (!inputPath) {
    console.error('Usage: node convert.js <input.md> [output.pdf] [--page-start N]');
    process.exit(1);
  }

  const absInput = resolve(inputPath);

  if (!outputPath) {
    outputPath = absInput
      .replace('Deepseek-pdf', 'Deepseek pdf')
      .replace(/\.md$/i, '.pdf');
    if (outputPath === absInput) {
      outputPath = absInput.replace(/\.md$/i, '.pdf');
    }
  }
  const absOutput = resolve(outputPath);

  console.log(`Reading: ${absInput}`);
  let md = readFileSync(absInput, 'utf-8');

  // Extract chapter title for running header
  const chapterMatch = md.match(/^## (Chapter \d+: .+)$/m);
  const chapterTitle = chapterMatch ? chapterMatch[1] : '';

  // Step 1: Extract d2 blocks and replace with unique placeholders
  const d2Blocks = [];
  md = md.replace(
    /```d2\r?\n([\s\S]*?)```\r?\n?/g,
    (match, source) => {
      const idx = d2Blocks.length;
      d2Blocks.push(source);
      return `<!-- D2_BLOCK_${idx} -->`;
    }
  );

  // Step 2: Compile d2 blocks to SVGs
  console.log(`Compiling ${d2Blocks.length} d2 diagrams...`);
  const compiledSvgs = d2Blocks.map(source => compileD2(source));

  marked.use({ renderer });

  // Step 3: Parse markdown (placeholders are invisible HTML comments)
  console.log('Converting markdown to HTML...');
  let bodyHtml = await marked.parse(md);

  // Step 4: Replace placeholders with compiled SVGs
  compiledSvgs.forEach((svg, idx) => {
    bodyHtml = bodyHtml.replace(`<!-- D2_BLOCK_${idx} -->`, svg);
  });

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${CSS}</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  const htmlPath = absOutput.replace(/\.pdf$/i, '.html');
  writeFileSync(htmlPath, fullHtml);
  console.log(`HTML written: ${htmlPath}`);

  console.log('Launching Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 528, height: 900 });

  const fileUrl = pathToFileURL(resolve(htmlPath)).href;
  await page.goto(fileUrl, {
    waitUntil: 'networkidle0',
    timeout: 60000
  });

  const headerHtml = chapterTitle
    ? `<div style="width:100%; padding:0 0.6in 0 0.75in; font-size:9pt; font-family:Georgia,'Times New Roman',serif; color:#999; vertical-align:top; text-align:right; font-style:italic;">${chapterTitle}</div>`
    : '<div></div>';

  console.log('Generating PDF...');
  await page.pdf({
    path: absOutput,
    width: '7in',
    height: '10in',
    margin: { top: '0.9in', bottom: '0.75in', left: '0.75in', right: '0.6in' },
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: headerHtml,
    footerTemplate: '<div></div>'
  });

  await browser.close();

  // Add sequential page numbers starting from pageStart
  await addPageNumbers(absOutput, pageStart);
  console.log(`\nPDF generated: ${absOutput}`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
