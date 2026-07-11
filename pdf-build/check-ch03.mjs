import { pathToFileURL } from 'url';
import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 528, height: 900 });
  const url = pathToFileURL('D:\\RevOps Book\\deepseek pdf\\ch03-the-customer-journey.html').href;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('.mermaid svg', { timeout: 15000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 1000));

  const info = await page.evaluate(() => {
    const diagrams = document.querySelectorAll('.mermaid svg');
    const wraps = document.querySelectorAll('div[style*="page-break-inside: avoid"]');
    const ds = Array.from(diagrams).map((svg, i) => ({
      i, w: Math.round(svg.getBoundingClientRect().width), h: Math.round(svg.getBoundingClientRect().height)
    }));
    return { totalHeight: Math.round(document.body.scrollHeight), diagrams: ds, wrapped: wraps.length };
  });

  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
