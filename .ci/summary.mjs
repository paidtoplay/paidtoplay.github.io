import fs from 'fs'; const r = s => { try { return JSON.parse(fs.readFileSync(s)) } catch { return null } };
const lh = d => { const m = r(d + '/manifest.json') || []; return m.map(x => `| ${x.url.replace('https://paidtoplay.github.io', '')} | ${Object.entries(x.summary).map(([k, v]) => k + ' ' + Math.round(v * 100)).join(' / ')} |`).join('\n') };
console.log('## Lighthouse mobile\n| URL | scores |\n|---|---|\n' + lh('reports/lh-mobile'));
console.log('\n## Lighthouse desktop\n| URL | scores |\n|---|---|\n' + lh('reports/lh-desktop'));
const v = r('reports/viewports.json'); if (v) {
  console.log('\n## Viewports\n' + v.viewports.map(x => `- ${x.w}x${x.h} ${x.p}: HTTP ${x.status}, overflow ${x.overflow}, h1 ${x.h1}, small targets ${x.nsmall} ${x.small.join('|')}, scrolled ${x.scrolled}`).join('\n'));
  console.log('\n## axe\n' + v.axe.map(a => `- ${a.w} ${a.p}: ${a.violations.length ? a.violations.map(x => x.id + '(' + x.impact + ',' + x.n + ') ' + JSON.stringify(x.t)).join('; ') : 'no violations'}`).join('\n'));
  console.log('\n404: ' + JSON.stringify(v.notfound) + '\nmenu: ' + JSON.stringify(v.menu)); }
const l = r('reports/links.json'); if (l) { const bad = l.links.filter(x => x.state === 'BROKEN'); console.log(`\n## Links\nscanned ${l.links.length}, broken ${bad.length}\n` + bad.slice(0, 30).map(x => `- ${x.status} ${x.url} (on ${x.parent})`).join('\n')); }
