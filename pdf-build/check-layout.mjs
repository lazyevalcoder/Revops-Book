import { pathToFileURL } from 'url';
import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 528, height: 900 });
  const url = pathToFileURL('D:\\RevOps Book\\deepseek pdf\\ch05-territory-and-segmentation-design.html').href;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('.mermaid svg', { timeout: 15000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 1000));
  
  const info = await page.evaluate(() => {
    const ph = 660;
    const th = document.body.scrollHeight;
    const tdp = document.getElementById('territory-design-process');
    const asdm = document.getElementById('account-segmentation-data-model');
    const tdpY = tdp ? Math.round(tdp.getBoundingClientRect().top + window.scrollY) : -1;
    const asdmY = asdm ? Math.round(asdm.getBoundingClientRect().top + window.scrollY) : -1;
    const wrapped = document.querySelectorAll('div[style*="page-break-inside: avoid"]');
    const diagrams = document.querySelectorAll('.mermaid svg');
    const ds = Array.from(diagrams).map((svg, i) => ({
      i, w: Math.round(svg.getBoundingClientRect().width), h: Math.round(svg.getBoundingClientRect().height)
    }));
    return { totalHeight: th, estPages: Math.ceil(th/ph), tdpY, tdpPage: Math.ceil(tdpY/ph), asdmY, asdmPage: Math.ceil(asdmY/ph), wrapped: wrapped.length, diagrams: ds };
  });
  
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
