import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { execSync } from 'child_process';
import { PDFDocument } from 'pdf-lib';

const CHAPTERS = [
  'ch01-introduction-to-revenue-operations',
  'ch02-business-models-and-revenue-models',
  'ch03-the-customer-journey',
  'ch04-go-to-market-architecture',
  'ch05-territory-and-segmentation-design',
];

const BASE_DIR = resolve(import.meta.dirname, '..');
const INPUT_DIR = resolve(BASE_DIR, 'Deepseek-pdf');
const OUTPUT_DIR = resolve(BASE_DIR, 'deepseek pdf');

async function buildAll() {
  let cumulativePages = 0;
  const pdfPaths = [];

  for (const slug of CHAPTERS) {
    const inputMd = resolve(INPUT_DIR, `${slug}.md`);
    const outputPdf = resolve(OUTPUT_DIR, `${slug}.pdf`);
    const pageStart = cumulativePages + 1;

    console.log(`\n=== Building ${slug} (page start: ${pageStart}) ===`);

    execSync(
      `node pdf-build\\convert.js "${inputMd}" "${outputPdf}" --page-start ${pageStart}`,
      { cwd: BASE_DIR, stdio: 'inherit', timeout: 120000 }
    );

    const pdfBytes = readFileSync(outputPdf);
    const doc = await PDFDocument.load(pdfBytes);
    const count = doc.getPageCount();
    cumulativePages += count;
    pdfPaths.push(outputPdf);

    console.log(`  ${slug}: ${count} pages (cumulative: ${cumulativePages})`);
  }

  console.log('\n=== Merging into revops-book ch01-ch05.pdf ===');

  const merged = await PDFDocument.create();
  for (const pdfPath of pdfPaths) {
    const bytes = readFileSync(pdfPath);
    const doc = await PDFDocument.load(bytes);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    for (const page of pages) merged.addPage(page);
  }

  const mergedPath = resolve(OUTPUT_DIR, 'revops-book ch01-ch05.pdf');
  writeFileSync(mergedPath, await merged.save());

  console.log(`\nDone: ${mergedPath}`);
  console.log(`Total pages: ${merged.getPageCount()}`);
}

buildAll().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
