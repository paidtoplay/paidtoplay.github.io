import puppeteer from 'puppeteer'; import { AxePuppeteer } from '@axe-core/puppeteer'; import fs from 'fs';
fs.mkdirSync('reports/shots', { recursive: true });
const B = 'https://paidtoplay.github.io';
const pages = ['/', '/games/', '/games/endless-runner/', '/rewards/', '/guides/block-puzzle-tips/', '/terms/', '/play/', '/this-page-does-not-exist-xyz/'];
const vps = [[360, 800, 1], [390, 844, 1], [768, 1024, 1], [1366, 768, 0], [1920, 1080, 0]];
const out = { viewports: [], axe: [], notfound: null, menu: null };
const br = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const [w, h, mob] of vps) for (const p of pages) {
  const pg = await br.newPage(); await pg.setViewport({ width: w, height: h, isMobile: !!mob, hasTouch: !!mob, deviceScaleFactor: 1 });
  const r = await pg.goto(B + p, { waitUntil: 'networkidle2', timeout: 60000 });
  const m = await pg.evaluate(() => {
    const small = [...document.querySelectorAll('a,button,input,summary')].filter(e => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && !e.closest('.hp,.vh,p,li:not(.navcta),td,figcaption') && (b.height < 44 || b.width < 44) }).map(e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30));
    return { sw: document.documentElement.scrollWidth, iw: innerWidth, h1: document.querySelectorAll('h1').length, small: small.slice(0, 8), nsmall: small.length } });
  await pg.evaluate(() => scrollTo(0, 900)); await new Promise(r => setTimeout(r, 300));
  const scrolled = await pg.evaluate(() => document.querySelector('#top')?.classList.contains('scrolled'));
  await pg.evaluate(() => scrollTo(0, 0));
  if (p === '/' || p === '/games/endless-runner/') await pg.screenshot({ path: `reports/shots/${w}x${h}${p.replace(/\//g, '_')}.png` });
  out.viewports.push({ w, h, p, status: r.status(), overflow: m.sw > m.iw, ...m, scrolled });
  if (w === 390 && p === '/') { // phone menu
    await pg.click('.menu'); await new Promise(r => setTimeout(r, 400));
    out.menu = await pg.evaluate(() => ({ open: document.getElementById('nav').classList.contains('open'), expanded: document.querySelector('.menu').getAttribute('aria-expanded') }));
    await pg.screenshot({ path: 'reports/shots/390-menu-open.png' }); }
  if (w === 1366 && p === '/') { await pg.hover('.hasmega > a'); await new Promise(r => setTimeout(r, 400)); await pg.screenshot({ path: 'reports/shots/1366-mega.png' });
    await pg.evaluate(() => scrollTo(0, document.body.scrollHeight)); await new Promise(r => setTimeout(r, 400)); await pg.screenshot({ path: 'reports/shots/1366-footer.png' }); }
  if (w === 360 && p === '/') { await pg.evaluate(() => scrollTo(0, document.body.scrollHeight)); await new Promise(r => setTimeout(r, 400)); await pg.screenshot({ path: 'reports/shots/360-footer.png' }); }
  if (w === 1366 || w === 390) { const a = await new AxePuppeteer(pg).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    out.axe.push({ w, p, violations: a.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes[0]?.target })) }); }
  if (p.includes('does-not-exist')) out.notfound = { status: r.status(), title: await pg.title() };
  await pg.close(); }
await br.close(); fs.writeFileSync('reports/viewports.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out.notfound), JSON.stringify(out.menu));
