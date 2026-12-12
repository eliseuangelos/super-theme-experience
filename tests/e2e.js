/* SUPER THEME EXPERIENCE — testes E2E (Playwright). Autor: Eliseu Fernandes Laurindo.
 * Uso: node tests/e2e.js [static|core|alien|fidelity|report|all]   (cada seção roda em < 5 min) */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto'), os = require('os');
const need = m => { try { return require(m); } catch (e) { return require('/opt/npm-tools/node_modules/' + m); } };
const pw = need('playwright'); let sharp = null; try { sharp = need('sharp'); } catch (e) {}
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out'), SHOTS = path.join(ROOT, 'docs', 'screens');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.md': 'text/markdown', '.txt': 'text/plain' };
const serve = dir => new Promise(r => { const s = http.createServer((q, res) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dir, p); if (!f.startsWith(dir)) { res.writeHead(403); return res.end(); } fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('nf'); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); }).listen(0, '127.0.0.1', () => r({ s, base: 'http://127.0.0.1:' + s.address().port })); });
const R = []; const ok = (n, c, i) => { R.push({ n, c: !!c, i: i === undefined ? '' : String(i) }); console.log((c ? '  ✔ ' : '  ✘ ') + n + (i ? '  — ' + i : '')); return !!c; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function newPage(b, o, count) {
  const ctx = await b.newContext(Object.assign({ viewport: { width: 1280, height: 800 }, acceptDownloads: true }, o)); const p = await ctx.newPage(); p.setDefaultTimeout(150000); p.errs = [];
  p.on('console', m => { if (m.type() === 'error') p.errs.push(m.text()); }); p.on('pageerror', e => p.errs.push('pageerror: ' + e.message));
  if (count) await p.addInitScript(() => { const o = window.requestAnimationFrame; window.__raf = 0; window.requestAnimationFrame = f => { window.__raf++; return o.call(window, f); }; });
  return p;
}
const ready = p => p.waitForFunction(() => window.SuperThemeUI && window.SuperTheme);
const cur = p => p.evaluate(() => SuperTheme.getCurrentTheme());
const attr = (p, a) => p.evaluate(a => document.documentElement.getAttribute(a), a);
const form = p => p.evaluate(() => ({ n: document.getElementById('f-nome').value, m: document.getElementById('f-msg').value, c: document.getElementById('f-ok').checked }));
const fillForm = async p => { await p.fill('#f-nome', 'Eliseu'); await p.fill('#f-msg', 'texto que deve sobreviver'); await p.check('#f-ok'); };
const sameForm = f => f.n === 'Eliseu' && f.m === 'texto que deve sobreviver' && f.c === true;
const ovHidden = p => p.evaluate(() => { const h = document.getElementById('alien-theme-root'); return h ? h.shadowRoot.getElementById('ov').hidden : null; });

/* ---------- 1. estático ---------- */
function staticChecks() {
  const lines = fs.readFileSync(path.join(ROOT, 'vendor/CHECKSUMS.sha256'), 'utf8').trim().split('\n'); let bad = 0;
  for (const l of lines) { const [h, f] = l.split(/\s+/); if (crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'vendor', f))).digest('hex') !== h) bad++; }
  ok('Originais em vendor/ conferem com o manifesto SHA-256 (' + lines.length + ' arquivos)', bad === 0, bad + ' divergência(s)');
  const up = '/mnt/user-data/uploads', Z = { 'day-night-experience': 'day-night-experience-main.zip', 'alien-invasion': 'alien-invasion-main.zip' };
  if (fs.existsSync(up)) { let n = 0, d = 0; for (const l of lines) { const [h, f] = l.split(/\s+/), [proj, ...rest] = f.replace(/^\.\//, '').split('/'); const zip = path.join(up, Z[proj]); if (!fs.existsSync(zip)) continue; n++; try { const buf = cp.execFileSync('unzip', ['-p', zip, proj + '-main/' + rest.join('/')], { maxBuffer: 1 << 26 }); if (crypto.createHash('sha256').update(buf).digest('hex') !== h) d++; } catch (e) { d++; } } ok('Cada arquivo de vendor/ é idêntico ao arquivo dentro do ZIP original enviado (' + n + ' comparados)', n > 0 && d === 0, d + ' diferença(s)'); }
  for (const f of ['js/super-theme.js', 'js/adapters.js', 'js/export.js', 'js/ui.js', 'js/demo.js']) { let e = ''; try { new Function(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch (x) { e = x.message; } ok('Sintaxe válida: ' + f, !e, e); }
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const touched = walk(path.join(ROOT, 'vendor')).filter(f => /\.(js|css|html)$/.test(f) && /SuperTheme|super-theme/.test(fs.readFileSync(f, 'utf8')));
  ok('Nenhum arquivo original em vendor/ referencia o Super Theme (integração só por adaptadores)', touched.length === 0, touched.join(', '));
}
async function contrast(b, base) {
  const p = await newPage(b); await p.goto(base + '/index.html'); await ready(p);
  const rows = await p.evaluate(() => SuperTheme.list().map(t => ({ id: t.id, tx: SuperTheme.ratio(t.t.text, t.t.bg), op: SuperTheme.ratio(t.t.onPrimary, t.t.primary), mu: SuperTheme.ratio(t.t.muted, t.t.surface), pr: SuperTheme.ratio(t.t.primary, t.t.bg) })));
  for (const r of rows) ok('Contraste WCAG AA — ' + r.id, r.tx >= 4.5 && r.op >= 4.5 && r.mu >= 4.5, 'texto ' + r.tx.toFixed(1) + ' · botão ' + r.op.toFixed(1) + ' · secundário ' + r.mu.toFixed(1) + ' · primária/fundo ' + r.pr.toFixed(1));
  await p.context().close();
}

/* ---------- 2. núcleo ---------- */
async function core(b, base) {
  let p = await newPage(b, {}, true); await p.goto(base + '/index.html'); await ready(p);
  const ids = await p.evaluate(() => SuperTheme.list().map(t => t.id)); ok('12 temas registrados', ids.length === 12, ids.join(', '));
  ok('Tema inicial é o padrão (day)', (await cur(p)) === 'day');
  await p.waitForFunction(() => document.getElementById('st-dn-slot') && !document.getElementById('st-dn-slot').hidden);
  for (const id of ['hacker', 'minimal', 'synthwave', 'cyberpunk', 'nordic', 'botanic', 'contrast', 'dracula', 'nord', 'night', 'day']) {
    const r = await p.evaluate(i => SuperTheme.setTheme(i), id); await sleep(id === 'hacker' ? 1500 : 700);
    const t = await p.evaluate(i => SuperTheme.getTheme(i), id);
    const s = await p.evaluate(() => ({ th: document.documentElement.dataset.stTheme, fx: document.documentElement.dataset.stFx, cv: document.querySelectorAll('canvas#st-fx').length, bg: getComputedStyle(document.documentElement).getPropertyValue('--st-bg').trim(), ov: document.documentElement.scrollWidth > innerWidth + 1 }));
    const want = ['matrix', 'synth', 'leaves'].includes(t.fx) && !t.noMotion ? 1 : 0;
    ok('Tema ' + id + ' ativa (tokens, efeito e canvas)', r === true && s.th === id && s.fx === t.fx && s.bg.toLowerCase() === t.t.bg.toLowerCase() && s.cv === want && !s.ov, 'fx=' + s.fx + ' canvas=' + s.cv);
    await p.screenshot({ path: path.join(SHOTS, id + '.jpg'), type: 'jpeg', quality: 62 });
  }
  ok('Sem erros de console durante a troca dos temas', p.errs.length === 0, p.errs.join(' | '));
  /* loops de animação */
  await p.evaluate(() => SuperTheme.setTheme('hacker')); await sleep(600); let a = await p.evaluate(() => window.__raf); await sleep(700); const on = (await p.evaluate(() => window.__raf)) - a;
  await p.evaluate(() => SuperTheme.setTheme('minimal')); await sleep(500); a = await p.evaluate(() => window.__raf); await sleep(700); const off = (await p.evaluate(() => window.__raf)) - a;
  ok('Um único loop rAF ativo no Hacker e nenhum após sair (recursos liberados)', on > 15 && off <= 2, 'Hacker: ' + on + ' quadros/0,7 s · Minimalista: ' + off);
  ok('Nunca mais de um canvas de efeitos', await p.evaluate(() => document.querySelectorAll('canvas#st-fx').length) === 0);
  /* persistência */
  await p.evaluate(() => SuperTheme.setTheme('dracula')); await p.evaluate(() => SuperTheme.mutate(s => { s.fav.push('nord'); s.enabled.cyberpunk = false; s.names.nord = 'Nord Escuro'; }));
  await p.reload(); await ready(p);
  const q = await p.evaluate(() => ({ c: SuperTheme.getCurrentTheme(), th: document.documentElement.dataset.stTheme, fav: SuperTheme.settings().fav, vis: SuperTheme.visible().map(t => t.id), nm: SuperTheme.getTheme('nord').name }));
  ok('Persistência: tema, favoritos, temas ativos e nomes sobrevivem ao recarregamento', q.c === 'dracula' && q.th === 'dracula' && q.fav.includes('nord') && !q.vis.includes('cyberpunk') && q.nm === 'Nord Escuro', JSON.stringify(q.fav));
  /* seletor, teclado e movimento */
  await p.evaluate(() => SuperTheme.mutate(s => { s.enabled.cyberpunk = true; s.fav = []; })); await p.evaluate(() => SuperTheme.setTheme('minimal'));
  await p.focus('#st-root .brush'); await p.keyboard.press('Enter'); await sleep(400);
  ok('Pincel abre o painel pelo teclado e o foco vai ao tema ativo', await p.evaluate(() => { const r = document.getElementById('st-root').shadowRoot; return r.querySelector('.brush').getAttribute('aria-expanded') === 'true' && r.activeElement && r.activeElement.dataset.id === 'minimal'; }));
  const heads = await p.evaluate(() => [...document.getElementById('st-root').shadowRoot.querySelectorAll('h4')].map(h => h.textContent)); ok('Painel organizado em 7 categorias', ['Clássicos', 'Tecnológicos', 'Futuristas', 'Naturais', 'Minimalistas', 'Desenvolvimento', 'Acessibilidade'].every(c => heads.includes(c)), heads.join(' · '));
  await p.keyboard.press('ArrowDown'); const nxt = await p.evaluate(() => document.getElementById('st-root').shadowRoot.activeElement.dataset.id); await p.keyboard.press('Enter'); await p.waitForFunction(i => SuperTheme.getCurrentTheme() === i, nxt);
  ok('Setas + Enter trocam de tema', (await cur(p)) === nxt, 'selecionado: ' + nxt);
  await p.keyboard.press('Escape'); await sleep(350); ok('Esc fecha o painel', await p.evaluate(() => document.getElementById('st-root').shadowRoot.getElementById('panel').hidden));
  await p.click('#st-root .brush'); await p.click('#st-root .fav[data-id=hacker]'); ok('Favoritar cria a seção Favoritos', await p.evaluate(() => SuperTheme.settings().fav.includes('hacker') && [...document.getElementById('st-root').shadowRoot.querySelectorAll('h4')][0].textContent.includes('Favoritos')));
  await p.click('#st-root [data-act=anim]'); ok('Botão de animações desliga o movimento', (await attr(p, 'data-st-motion')) === 'off' && !(await p.evaluate(() => SuperTheme.getAnimations())));
  { const t1 = Date.now(); await p.evaluate(() => SuperTheme.setTheme('night')); ok('Animações desligadas: Day & Night troca direto pela API original (setAnimation(false))', (await cur(p)) === 'night' && Date.now() - t1 < 1500, (Date.now() - t1) + ' ms'); await p.evaluate(() => SuperTheme.setTheme('minimal')); }
  await p.click('#st-root [data-act=anim]'); ok('…e liga novamente', (await attr(p, 'data-st-motion')) === 'on'); await p.click('#st-root .brush');
  /* theme builder */
  await p.evaluate(() => SuperThemeUI.openBuilder('themes')); const bs = '#st-root ';
  await p.locator(bs + 'tr[data-id=cyberpunk] input[data-f=en]').uncheck(); ok('Builder desativa um tema (some do seletor)', await p.evaluate(() => !SuperTheme.visible().some(t => t.id === 'cyberpunk')));
  await p.locator(bs + 'tr[data-id=cyberpunk] input[data-f=en]').check();
  await p.locator(bs + 'tr[data-id=nord] input[data-f=def]').check(); ok('Builder define o tema padrão', await p.evaluate(() => SuperTheme.settings().def === 'nord'));
  const before = await p.evaluate(() => SuperTheme.list().map(t => t.id)); await p.click(bs + 'tr[data-id=hacker] [data-act=up]'); const after = await p.evaluate(() => SuperTheme.list().map(t => t.id));
  ok('Builder reordena temas', after.indexOf('hacker') === before.indexOf('hacker') - 1);
  await p.locator(bs + 'tr[data-id=dracula] input[data-f=name]').fill('Drácula Dev'); await p.keyboard.press('Tab'); ok('Builder renomeia temas', await p.evaluate(() => SuperTheme.getTheme('dracula').name === 'Drácula Dev'));
  await p.click(bs + '[data-act=tab][data-tab=editor]'); await sleep(300);
  await p.selectOption(bs + 'select[data-src=colors]', 'dracula'); await p.selectOption(bs + 'select[data-src=type]', 'minimal'); await p.selectOption(bs + 'select[data-fx]', 'matrix'); await sleep(400);
  const hv = await p.evaluate(() => ({ bg: getComputedStyle(document.documentElement).getPropertyValue('--st-bg').trim(), fx: document.documentElement.dataset.stFx, th: document.documentElement.dataset.stTheme, font: getComputedStyle(document.documentElement).getPropertyValue('--st-font').includes('Helvetica') }));
  ok('Pré-visualização ao vivo: cores do Dracula + tipografia Minimalista + efeito Hacker', hv.bg.toLowerCase() === '#282a36' && hv.fx === 'matrix' && hv.th === '__draft__' && hv.font, JSON.stringify(hv));
  await p.locator(bs + 'input[type=color][data-c=primary]').fill('#ff8800'); ok('Color picker altera a cor ao vivo', (await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--st-primary').trim())).toLowerCase() === '#ff8800');
  await p.locator(bs + 'input[type=text][data-c=accent]').fill('#12ab34'); ok('Campo HEX altera a cor ao vivo', (await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--st-accent').trim())).toLowerCase() === '#12ab34');
  await p.locator(bs + 'input[data-r="t:radius"]').fill('20'); ok('Slider de raio altera as bordas ao vivo', (await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--st-radius').trim())) === '20px');
  await p.fill(bs + 'input[data-name]', 'Híbrido Teste'); await p.click(bs + '[data-act=savetheme]'); await p.waitForFunction(() => SuperTheme.getCurrentTheme().startsWith('custom-')); await sleep(400);
  const hid = await p.evaluate(() => SuperTheme.getCurrentTheme()); ok('Tema híbrido salvo e aplicado', hid.startsWith('custom-') && (await attr(p, 'data-st-fx')) === 'matrix' && (await p.evaluate(() => document.querySelectorAll('canvas#st-fx').length)) === 1, hid);
  await p.selectOption(bs + 'select[data-src=colors]', 'contrast'); await sleep(300);
  ok('Validação: efeito animado + paleta Alto Contraste é bloqueado e avisado', (await attr(p, 'data-st-fx')) === 'none' && await p.evaluate(() => document.getElementById('st-root').shadowRoot.querySelectorAll('.val .err').length) >= 1);
  await p.evaluate(() => SuperThemeUI.closeBuilder()); await sleep(300);
  await p.reload(); await ready(p); ok('Híbrido persiste após recarregar', (await cur(p)) === hid && await p.evaluate(h => !!SuperTheme.settings().custom[h], hid));
  /* exportação */
  const files = await p.evaluate(async h => Object.keys(await SuperThemeExport.build(['hacker', h])), hid); ok('Exportação gera CSS, JS, JSON, HTML e README', ['super-theme.css', 'super-theme.js', 'themes.json', 'demo.html', 'README.txt'].every(f => files.includes(f)), files.join(', '));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ste-')); const dl = async (fmt, ids) => { const [d] = await Promise.all([p.waitForEvent('download'), p.evaluate(([f, i]) => SuperThemeExport.download(f, i, { all: f === 'json' }), [fmt, ids])]); const f = path.join(tmp, d.suggestedFilename()); await d.saveAs(f); return f; };
  for (const [fmt, ids] of [['css', ['hacker']], ['js', ['hacker', hid]], ['json', [hid]], ['html', ['nord']]]) { const f = await dl(fmt, ids); ok('Download ' + fmt.toUpperCase() + ' gerado', fs.statSync(f).size > 200, path.basename(f) + ' · ' + fs.statSync(f).size + ' B'); }
  const zip = await dl('zip', ['hacker', 'minimal', 'nord']); let t = ''; try { t = cp.execFileSync('unzip', ['-t', zip]).toString(); } catch (e) { t = String(e.stdout); } ok('ZIP íntegro (unzip -t)', /No errors detected/.test(t), path.basename(zip));
  const ex = path.join(tmp, 'x'); fs.mkdirSync(ex); cp.execFileSync('unzip', ['-q', zip, '-d', ex]); const srv = await serve(path.join(ex, 'super-theme-experience-export')); const q2 = await newPage(b); await q2.goto(srv.base + '/demo.html');
  await q2.evaluate(() => SuperTheme.setTheme('nord')); await sleep(300); const xr = await q2.evaluate(() => ({ th: document.documentElement.dataset.stTheme, cur: SuperTheme.getCurrentTheme(), n: SuperTheme.visible().length, bg: getComputedStyle(document.body).backgroundColor }));
  ok('Pacote exportado funciona fora da demonstração (SuperTheme.setTheme)', xr.th === 'nord' && xr.cur === 'nord' && xr.n === 3, JSON.stringify(xr)); await q2.evaluate(() => SuperTheme.reset()); ok('Exportação: sem erros de console', q2.errs.length === 0, q2.errs.join('|')); await q2.context().close(); srv.s.close();
  const zip2 = await dl('zip', ['day', 'night', 'alien', 'dracula']); const lst = cp.execFileSync('unzip', ['-l', zip2]).toString(); ok('ZIP com motores originais inclui adapters.js, vendor/ e licenças MIT', ['adapters.js', 'vendor/day-night-experience/component/day-night.js', 'vendor/alien-invasion/js/alien-theme.js', 'vendor/alien-invasion/LICENSE', 'vendor/day-night-experience/LICENSE'].every(f => lst.includes(f)));
  const jf = await dl('json', [hid]); await p.evaluate(h => SuperTheme.mutate(s => { delete s.custom[h]; }), hid); const n = await p.evaluate(txt => SuperTheme.importData(JSON.parse(txt)), fs.readFileSync(jf, 'utf8')); ok('Importação de JSON restaura o tema personalizado', n === 1 && await p.evaluate(() => Object.keys(SuperTheme.settings().custom).length) >= 1);
  ok('Sem erros de console (builder, exportação, persistência)', p.errs.length === 0, p.errs.join(' | '));
  /* restaurar */
  await p.evaluate(() => SuperTheme.reset()); const rs = await p.evaluate(() => ({ c: SuperTheme.getCurrentTheme(), cu: Object.keys(SuperTheme.settings().custom).length, def: SuperTheme.settings().def, fav: SuperTheme.settings().fav.length }));
  ok('Restaurar configurações originais', rs.c === 'day' && rs.cu === 0 && rs.def === 'day' && rs.fav === 0, JSON.stringify(rs)); await p.context().close();
  /* mobile */
  const m = await newPage(b, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await m.goto(base + '/index.html'); await ready(m); await m.tap('#st-root .brush'); await sleep(400);
  const mb = await m.evaluate(() => { const r = document.getElementById('st-root').shadowRoot, bx = r.getElementById('panel').getBoundingClientRect(), br = r.querySelector('.brush').getBoundingClientRect(); return { l: bx.left, r: bx.right, t: bx.top, b: bx.bottom, vw: innerWidth, vh: innerHeight, br: br.right, ov: document.documentElement.scrollWidth > innerWidth + 1 }; });
  ok('Mobile (390×844): painel cabe na tela, pincel visível, sem rolagem horizontal', mb.l >= 0 && mb.r <= mb.vw && mb.t >= 0 && mb.b <= mb.vh && mb.br <= mb.vw && !mb.ov, JSON.stringify(mb));
  await m.tap('#st-root [data-id=hacker][data-act=pick]'); await sleep(900); ok('Mobile: toque seleciona o tema', (await cur(m)) === 'hacker'); await m.screenshot({ path: path.join(SHOTS, 'mobile-hacker.jpg'), type: 'jpeg', quality: 62 });
  ok('Mobile: sem erros de console', m.errs.length === 0, m.errs.join('|')); await m.context().close();
  /* movimento reduzido */
  const r = await newPage(b, { reducedMotion: 'reduce' }, true); await r.goto(base + '/index.html'); await ready(r); await r.evaluate(() => SuperTheme.setTheme('hacker')); await sleep(900);
  const rr = await r.evaluate(() => ({ mo: document.documentElement.dataset.stMotion, cv: document.querySelectorAll('canvas#st-fx').length, an: document.getAnimations().length }));
  ok('prefers-reduced-motion: sem canvas, sem animações CSS', rr.mo === 'off' && rr.cv === 0 && rr.an === 0, JSON.stringify(rr));
  const t0 = Date.now(); await r.evaluate(() => SuperTheme.setTheme('night')); ok('prefers-reduced-motion: Day/Night troca direto (sem cinematografia)', (await cur(r)) === 'night' && Date.now() - t0 < 1500, (Date.now() - t0) + ' ms');
  await r.evaluate(() => SuperTheme.setTheme('contrast')); await r.context().close();
  const c = await newPage(b); await c.goto(base + '/index.html'); await ready(c); await c.evaluate(() => SuperTheme.setTheme('contrast')); await sleep(500);
  ok('Alto Contraste: nenhuma animação automática (mesmo com animações ligadas)', await c.evaluate(() => document.documentElement.dataset.stMotion === 'off' && document.getAnimations().length === 0 && document.querySelectorAll('#st-fx').length === 0));
  await c.focus('#st-root .brush'); ok('Foco visível no pincel (contorno amarelo no Alto Contraste)', await c.evaluate(() => getComputedStyle(document.getElementById('st-root').shadowRoot.querySelector('.brush')).outlineStyle !== 'none')); await c.context().close();
}

/* ---------- 3. Alien Invasion integrado ---------- */
async function alien(b, base) {
  let p = await newPage(b); await p.goto(base + '/index.html'); await ready(p); await p.evaluate(() => SuperTheme.setTheme('minimal')); await fillForm(p); await p.evaluate(() => scrollTo(0, 420)); const y0 = await p.evaluate(() => scrollY);
  const t0 = Date.now(), run = p.evaluate(() => SuperTheme.setTheme('alien')); await sleep(3200);
  await p.click('#st-root .brush'); const acc = await p.evaluate(() => { const r = document.getElementById('st-root'), b = r.shadowRoot.querySelector('.brush').getBoundingClientRect(); return { top: document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) === r, open: !r.shadowRoot.getElementById('panel').hidden }; });
  ok('Seletor continua acessível e acima da camada do Alien durante a invasão', acc.top && acc.open, JSON.stringify(acc)); await p.click('#st-root .brush');
  ok('Invasão completa concluída pelo motor original', (await run) === true, ((Date.now() - t0) / 1000).toFixed(1) + ' s');
  const s = await p.evaluate(() => ({ th: document.documentElement.dataset.stTheme, al: document.documentElement.dataset.alienTheme, dark: AlienTheme.isDark(), y: scrollY, anims: document.getAnimations().filter(a => a.effect && a.effect.target && !a.effect.target.closest('#st-root') && a.playState === 'running').length, bg: getComputedStyle(document.body).backgroundColor }));
  ok('Alien: tema escuro original aplicado (data-alien-theme=dark) e tokens do tema', s.th === 'alien' && s.al === 'dark' && s.dark, JSON.stringify(s));
  ok('Alien: animações do motor foram canceladas ao final (nenhuma presa)', s.anims === 0, s.anims + ' em execução'); ok('Alien: posição de rolagem restaurada', Math.abs(s.y - y0) < 5, 'antes ' + y0 + ' · depois ' + s.y);
  ok('Alien: formulário preservado após a abdução', sameForm(await form(p)), JSON.stringify(await form(p))); await sleep(500); await p.screenshot({ path: path.join(SHOTS, 'alien.jpg'), type: 'jpeg', quality: 62 });
  await p.reload(); await ready(p); await p.waitForFunction(() => window.AlienTheme && AlienTheme.isDark()); ok('Alien: persistência do motor restaura o tema escuro sem repetir a invasão', (await attr(p, 'data-st-theme')) === 'alien' && (await attr(p, 'data-alien-theme')) === 'dark');
  await fillForm(p); await p.evaluate(() => SuperTheme.setTheme('hacker')); await sleep(600);
  const l = await p.evaluate(() => ({ th: document.documentElement.dataset.stTheme, al: document.documentElement.dataset.alienTheme, dark: AlienTheme.isDark(), btn: getComputedStyle(document.getElementById('alien-theme-root').shadowRoot.getElementById('btn')).display }));
  ok('Sair do Alien: motor devolve o tema original e o botão alienígena some', l.th === 'hacker' && l.al === 'light' && !l.dark && l.btn === 'none', JSON.stringify(l)); ok('Sair do Alien: formulário intacto', sameForm(await form(p)));
  ok('Alien: sem erros de console', p.errs.length === 0, p.errs.join(' | ')); await p.context().close();
  /* cancelamento */
  p = await newPage(b); await p.goto(base + '/index.html'); await ready(p); await p.evaluate(() => SuperTheme.setTheme('minimal')); await fillForm(p); await p.evaluate(() => scrollTo(0, 300)); const yc = await p.evaluate(() => scrollY);
  const r1 = p.evaluate(() => SuperTheme.setTheme('alien')); await sleep(2800); ok('Invasão em andamento (overlay visível)', (await ovHidden(p)) === false); await p.keyboard.press('Escape'); const res = await r1; await sleep(300);
  const cn = await p.evaluate(() => ({ th: document.documentElement.dataset.stTheme, al: document.documentElement.dataset.alienTheme, y: scrollY }));
  ok('ESC cancela: página volta consistente ao tema anterior', res === false && cn.th === 'minimal' && cn.al !== 'dark' && (await ovHidden(p)) === true && Math.abs(cn.y - yc) < 5, JSON.stringify(cn)); ok('ESC: formulário e estado preservados', sameForm(await form(p)));
  await p.evaluate(() => SuperTheme.setTheme('hacker')); ok('Após cancelar, trocar de tema continua funcionando', (await cur(p)) === 'hacker');
  /* troca no meio da invasão */
  const r2 = p.evaluate(() => SuperTheme.setTheme('alien')); await sleep(2000); const r3 = p.evaluate(() => SuperTheme.setTheme('nord')); const [a2, a3] = await Promise.all([r2, r3]);
  ok('Escolher outro tema durante a invasão a cancela e aplica o novo', a2 === false && a3 === true && (await cur(p)) === 'nord' && (await ovHidden(p)) === true, 'alien=' + a2 + ' nord=' + a3); ok('Cancelamentos: sem erros de console', p.errs.length === 0, p.errs.join(' | ')); await p.context().close();
  /* movimento reduzido */
  p = await newPage(b, { reducedMotion: 'reduce' }); await p.goto(base + '/index.html'); await ready(p); const tt = Date.now(); const rr = await p.evaluate(() => SuperTheme.setTheme('alien'));
  ok('prefers-reduced-motion: Alien troca direto, sem a sequência cinematográfica', rr === true && Date.now() - tt < 4000 && (await attr(p, 'data-alien-theme')) === 'dark', (Date.now() - tt) + ' ms'); await p.context().close();
}

/* ---------- 4. fidelidade: motor original isolado × integrado ---------- */
const RECORDER = () => {
  window.__tl = []; let t0 = null; const mark = l => { const n = performance.now(); if (t0 === null && (l === 'start' || l === 'dn-stage:in')) t0 = n; window.__tl.push([l, t0 === null ? -1 : Math.round(n - t0)]); };
  document.addEventListener('alien-theme-change', e => mark('theme:' + e.detail)); document.addEventListener('daynight:change', e => mark('dn:' + e.detail.theme));
  const attach = host => { const sh = host.shadowRoot, ov = sh.getElementById('ov'), msg = sh.getElementById('msg'), beam = sh.getElementById('beam');
    new MutationObserver(() => mark(ov.hidden ? 'end' : 'start')).observe(ov, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(() => mark('ov:' + ov.className)).observe(ov, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(() => mark('msg:' + msg.textContent)).observe(msg, { childList: true, subtree: true });
    new MutationObserver(() => mark('beam:' + beam.className)).observe(beam, { attributes: true, attributeFilter: ['class'] }); };
  new MutationObserver(ms => { for (const m of ms) { for (const n of m.addedNodes) { if (n.id === 'alien-theme-root') attach(n); if (n.classList && n.classList.contains('dn-stage')) mark('dn-stage:in'); } for (const n of m.removedNodes) if (n.classList && n.classList.contains('dn-stage')) mark('dn-stage:out'); } }).observe(document, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => new MutationObserver(() => mark('attr:' + document.documentElement.getAttribute('data-st-theme'))).observe(document.documentElement, { attributes: true, attributeFilter: ['data-st-theme'] }));
};
async function diff(a, b) {
  if (!sharp) return null; const f = async x => (await sharp(x).resize(160, 100, { fit: 'fill' }).greyscale().raw().toBuffer()), A = await f(a), B = await f(b); let s = 0; for (let i = 0; i < A.length; i++) s += Math.abs(A[i] - B[i]); return s / A.length;
}
function compare(name, A, B, tol, skip) {
  const f = tl => tl.filter(x => !skip.test(x[0])); const a = f(A), b = f(B), la = a.map(x => x[0]).join('›'), lb = b.map(x => x[0]).join('›');
  ok(name + ': mesma sequência de etapas (' + a.length + ' marcos)', la === lb, la === lb ? '' : '\n    original:  ' + la + '\n    integrado: ' + lb);
  let mx = 0; const n = Math.min(a.length, b.length); for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(a[i][1] - b[i][1]));
  ok(name + ': tempos equivalentes (maior diferença ≤ ' + tol + ' ms)', mx <= tol, 'maior diferença ' + mx + ' ms · duração total ' + (a.length ? a[a.length - 1][1] : '?') + ' ms (original) × ' + (b.length ? b[b.length - 1][1] : '?') + ' ms (integrado)');
}
async function dnRun(b, base, mode) {
  const p = await newPage(b, { viewport: { width: 900, height: 600 } }); await p.addInitScript(RECORDER); await p.goto(base + '/tests/fixture.html?mode=' + mode);
  if (mode === 'raw') { await p.addScriptTag({ url: base + '/vendor/day-night-experience/component/day-night.js' }); await p.addStyleTag({ url: base + '/vendor/day-night-experience/component/day-night.css' }); await p.evaluate(() => { window.__inst = DayNight.init({ mode: 'cinematic', theme: 'light', persistence: false, respectSystem: false, attribute: 'data-dn-mode', apply: t => document.documentElement.setAttribute('data-st-theme', t === 'dark' ? 'night' : 'day') }); }); }
  else await p.waitForFunction(() => document.getElementById('st-dn-slot') && !document.getElementById('st-dn-slot').hidden);
  await sleep(700); await p.evaluate(() => { window.__tl.length = 0; });
  const run = mode === 'raw' ? p.evaluate(() => { const r = new Promise(res => document.addEventListener('daynight:change', res, { once: true })); __inst.set('dark'); return r; }) : p.evaluate(() => SuperTheme.setTheme('night'));
  await p.waitForSelector('.dn-stage', { state: 'attached' }); await sleep(900); const shot = await p.screenshot({ path: path.join(OUT, 'dn-' + mode + '.png') }); await run; await sleep(300);
  const tl = await p.evaluate(() => __tl.slice()); ok('Day & Night (' + mode + '): sem erros de console', p.errs.length === 0, p.errs.join('|')); await p.context().close(); return { tl, shot };
}
async function alienRun(b, base, mode) {
  const p = await newPage(b, { viewport: { width: 900, height: 600 } }); await p.addInitScript(RECORDER); await p.goto(base + '/tests/fixture.html?mode=' + mode);
  if (mode === 'raw') { await p.evaluate(() => { window.AlienThemeConfig = { exclude: ['#st-root', '#st-dn-slot', '#st-fx'], position: 'bottom-left' }; try { localStorage.setItem('alien-theme:' + location.host, 'light'); } catch (e) {} }); await p.addScriptTag({ url: base + '/vendor/alien-invasion/js/alien-theme.js' }); }
  else await p.waitForFunction(() => document.getElementById('st-dn-slot') && !document.getElementById('st-dn-slot').hidden);
  await sleep(700); await p.evaluate(() => { window.__tl.length = 0; });
  if (mode === 'raw') await p.evaluate(() => { AlienTheme.activate(); }); else await p.evaluate(() => { window.__run = SuperTheme.setTheme('alien'); });
  await p.waitForFunction(() => __tl.some(x => x[0] === 'start')); await sleep(800); const s1 = await p.screenshot({ path: path.join(OUT, 'alien-' + mode + '-alert.png') });
  await p.waitForFunction(() => __tl.some(x => x[0] === 'beam:on')); await sleep(500); const s2 = await p.screenshot({ path: path.join(OUT, 'alien-' + mode + '-beam.png') });
  await p.waitForFunction(() => __tl.some(x => x[0] === 'end')); await sleep(700);
  const tl = await p.evaluate(() => __tl.slice()), dark = await p.evaluate(() => AlienTheme.isDark()); ok('Alien Invasion (' + mode + '): termina no tema escuro', dark); ok('Alien Invasion (' + mode + '): sem erros de console', p.errs.length === 0, p.errs.join('|')); await p.context().close(); return { tl, s1, s2 };
}
async function fidelity(b, base) {
  const [d1, d2] = [await dnRun(b, base, 'raw'), await dnRun(b, base, 'integrated')]; compare('Day & Night', d1.tl, d2.tl, 250, /^attr:day$/);
  const dd = await diff(d1.shot, d2.shot); if (dd !== null) ok('Day & Night: quadro da Terra a 0,9 s equivalente (diferença média de pixel ≤ 12/255)', dd <= 12, dd.toFixed(2) + '/255');
  const [a1, a2] = [await alienRun(b, base, 'raw'), await alienRun(b, base, 'integrated')]; compare('Alien Invasion', a1.tl, a2.tl, 400, /^attr:/);
  for (const [k, n] of [['s1', 'alerta'], ['s2', 'raio de abdução']]) { const v = await diff(a1[k], a2[k]); if (v !== null) ok('Alien Invasion: quadro "' + n + '" equivalente (diferença média ≤ 12/255)', v <= 12, v.toFixed(2) + '/255'); }
  const dir = path.join(ROOT, 'docs', 'fidelity'); fs.mkdirSync(dir, { recursive: true }); for (const [f, t] of [['dn-raw.png', 'daynight-original.png'], ['dn-integrated.png', 'daynight-integrado.png'], ['alien-raw-alert.png', 'alien-original-alerta.png'], ['alien-integrated-alert.png', 'alien-integrado-alerta.png'], ['alien-raw-beam.png', 'alien-original-raio.png'], ['alien-integrated-beam.png', 'alien-integrado-raio.png']]) if (fs.existsSync(path.join(OUT, f))) fs.copyFileSync(path.join(OUT, f), path.join(dir, t));
  fs.writeFileSync(path.join(OUT, 'timelines.json'), JSON.stringify({ daynight: { original: d1.tl, integrado: d2.tl }, alien: { original: a1.tl, integrado: a2.tl } }, null, 1));
}

/* ---------- relatório ---------- */
function report() {
  const names = { static: 'Verificações estáticas e acessibilidade (contraste)', core: 'Sistema de temas, seletor, Builder, persistência, exportação, mobile e movimento reduzido', alien: 'Alien Invasion integrado (invasão, cancelamento, restauração)', fidelity: 'Fidelidade: motor original isolado × integrado' }; let md = '# Resultado dos testes\n\nGerado por `node tests/e2e.js` (Chromium via Playwright) em ' + new Date().toISOString().slice(0, 10) + '.\n', pass = 0, tot = 0;
  for (const k of Object.keys(names)) { const f = path.join(OUT, 'results-' + k + '.json'); if (!fs.existsSync(f)) continue; const rs = JSON.parse(fs.readFileSync(f)); md += '\n## ' + names[k] + '\n\n| | Teste | Detalhe |\n|---|---|---|\n'; for (const r of rs) { tot++; if (r.c) pass++; md += '| ' + (r.c ? '✅' : '❌') + ' | ' + r.n.replace(/\|/g, '/') + ' | ' + String(r.i).replace(/\n/g, ' ').replace(/\|/g, '/').slice(0, 260) + ' |\n'; } }
  md += '\n**Total: ' + pass + ' de ' + tot + ' verificações aprovadas.**\n'; fs.writeFileSync(path.join(ROOT, 'docs', 'TEST-RESULTS.md'), md); console.log('\n' + pass + '/' + tot + ' aprovadas → docs/TEST-RESULTS.md'); return pass === tot;
}
(async () => {
  const sec = process.argv[2] || 'all'; if (sec === 'report') return process.exit(report() ? 0 : 1);
  const srv = await serve(ROOT), browser = await pw.chromium.launch(), S = { static: async b => { staticChecks(); await contrast(b, srv.base); }, core, alien, fidelity }; let fail = 0;
  for (const k of sec === 'all' ? Object.keys(S) : [sec]) { R.length = 0; console.log('\n== ' + k); try { await S[k](browser, srv.base); } catch (e) { ok('Exceção na seção ' + k, false, e.message); } fs.writeFileSync(path.join(OUT, 'results-' + k + '.json'), JSON.stringify(R)); fail += R.filter(r => !r.c).length; }
  await browser.close(); srv.s.close(); console.log('\n' + (fail ? fail + ' falha(s)' : 'tudo aprovado')); process.exit(fail ? 1 : 0);
})();
