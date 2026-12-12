/*! SUPER THEME EXPERIENCE — runtime v1.0.0
 *  Criado, desenvolvido e mantido por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/
 *  Integra e expande Day & Night Experience e Alien Invasion (mesmo autor). Licença MIT. */
(function (W) {
'use strict';
if (W.SuperTheme) return;
const D = document, H = D.documentElement, KEY = 'super-theme-experience:v1', VER = '1.0.0', BOOT = W.SuperThemeBoot || {};
const FONTS = {
  sans: 'Inter,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
  swiss: '"Helvetica Neue",Helvetica,Arial,sans-serif',
  serif: 'Georgia,"Times New Roman",serif',
  round: 'ui-rounded,Nunito,"Segoe UI",system-ui,sans-serif',
  mono: 'ui-monospace,"JetBrains Mono","Fira Code",Consolas,"Courier New",monospace'
};
const KEYS = ['bg', 'surface', 'surface2', 'text', 'muted', 'primary', 'secondary', 'accent', 'border', 'onPrimary'];
const FXLIST = { none: 'Nenhum', matrix: 'Chuva de caracteres (Hacker)', synth: 'Sol e grade (Synthwave)', leaves: 'Folhas flutuando (Botânico)', glitch: 'Glitch e HUD (Cyberpunk)', aurora: 'Gradientes ambientes (Nórdico)' };
const ALIAS = { minimalista: 'minimal', nordico: 'nordic', 'nórdico': 'nordic', botanico: 'botanic', 'botânico': 'botanic', 'alto-contraste': 'contrast', 'high-contrast': 'contrast', retrowave: 'synthwave', 'alien-invasion': 'alien' };
const BASE = { font: FONTS.sans, mono: FONTS.mono, headLs: '0', radius: 12, borderW: 1, shadow: .6, glow: 0, space: 1 };
const th = (id, name, cat, icon, desc, c, x) => Object.assign({ id, name, cat, icon, desc, fx: 'none' }, x, { t: Object.assign({}, BASE, KEYS.reduce((o, k, i) => (o[k] = c[i], o), {}), x && x.t) });
/* ordem das cores: bg, surface, surface2, text, muted, primary, secondary, accent, border, onPrimary */
const BUILTIN = [
  th('day', 'Day', 'Clássicos', '☀️', 'Experiência original Day & Night: a Terra gira na transição para o dia.', ['#f4f7fb', '#ffffff', '#e9eff5', '#162638', '#526579', '#2563eb', '#0ea5e9', '#b45309', '#d5dee8', '#ffffff'], { engine: 'daynight', mode: 'light' }),
  th('night', 'Night', 'Clássicos', '🌙', 'Experiência original Day & Night: a noite, com a mesma transição cinematográfica.', ['#111c28', '#1b2a3a', '#24364a', '#edf3f8', '#b7c5d3', '#83b4ff', '#5eead4', '#fbbf24', '#3a4d60', '#0d1b2a'], { engine: 'daynight', mode: 'dark' }),
  th('alien', 'Alien Invasion', 'Futuristas', '👽', 'Experiência original Alien Invasion: nave, abdução, sobrecarga e explosão.', ['#000000', '#050b18', '#0a1426', '#dbe9ff', '#8fa6cc', '#00AFFF', '#00F0FF', '#00F0FF', '#00AFFF55', '#000000'], { engine: 'alien', t: { glow: 1 } }),
  th('hacker', 'Hacker', 'Tecnológicos', '💻', 'Terminal de invasão digital: chuva de caracteres, scanlines e brilho neon.', ['#020402', '#0b130c', '#101d12', '#b9ffb0', '#4fbf5a', '#39FF14', '#00FF41', '#adff2f', '#39ff1455', '#001a00'], { fx: 'matrix', t: { font: FONTS.mono, radius: 2, glow: 1.2, shadow: .3 } }),
  th('minimal', 'Minimalista', 'Minimalistas', '◻️', 'Monocromático, espaçoso e silencioso.', ['#ffffff', '#fafafa', '#f0f0f0', '#111111', '#5f5f5f', '#111111', '#444444', '#6b6b6b', '#dcdcdc', '#ffffff'], { t: { font: FONTS.swiss, headLs: '-.02em', radius: 2, shadow: .15, space: 1.15 } }),
  th('synthwave', 'Synthwave', 'Futuristas', '🌅', 'Sol retrô, grade em perspectiva, estrelas e horizonte neon.', ['#1A0B2E', '#251042', '#31165a', '#f5e9ff', '#bba6dc', '#FF2975', '#00F0FF', '#FF901F', '#ff297566', '#1A0B2E'], { fx: 'synth', t: { font: FONTS.round, radius: 6, glow: 1.4, headLs: '.04em' } }),
  th('cyberpunk', 'Cyberpunk', 'Tecnológicos', '🤖', 'Glitch digital, letreiros neon, painéis HUD e interferências.', ['#070F34', '#0c1747', '#112061', '#e8f6ff', '#92b4ff', '#FCEE0A', '#FF0055', '#00E5FF', '#fcee0a66', '#070F34'], { fx: 'glitch', t: { radius: 0, glow: 1.2, headLs: '.02em' } }),
  th('nordic', 'Nórdico', 'Naturais', '❄️', 'Pastel suave: creme, azul acinzentado e rosa queimado.', ['#F4F1EC', '#fbf9f6', '#ebe6dd', '#3b4351', '#586271', '#4f6d84', '#9e5656', '#9e5656', '#ddd6cb', '#ffffff'], { fx: 'aurora', t: { font: FONTS.round, radius: 16, shadow: .25, space: 1.1 } }),
  th('botanic', 'Botânico', 'Naturais', '🌿', 'Floresta: verde-musgo, sálvia, café e luz entre as folhas.', ['#F2EFE9', '#fbfaf6', '#e6ebdc', '#33281f', '#5e5a48', '#355E3B', '#506b45', '#8b5e3c', '#b7c5a9', '#ffffff'], { fx: 'leaves', t: { font: FONTS.serif, radius: 14, shadow: .3 } }),
  th('contrast', 'Alto Contraste', 'Acessibilidade', '◐', 'Preto, branco e amarelo; foco evidente e sem animações automáticas.', ['#000000', '#000000', '#1a1a1a', '#ffffff', '#f0f0f0', '#ffff00', '#ffffff', '#ffff00', '#ffffff', '#000000'], { noMotion: true, t: { radius: 4, borderW: 3, shadow: 0 } }),
  th('dracula', 'Dracula', 'Desenvolvimento', '🧛', 'Ferramenta de desenvolvimento: roxo, rosa e verde sobre grafite.', ['#282A36', '#44475A', '#343746', '#F8F8F2', '#b4bde6', '#BD93F9', '#FF79C6', '#50FA7B', '#6272A4', '#282A36'], { t: { font: FONTS.mono, radius: 8, shadow: .4 } }),
  th('nord', 'Nord', 'Desenvolvimento', '🧊', 'Azul gelo organizado e confortável para leitura longa.', ['#2E3440', '#3B4252', '#434C5E', '#ECEFF4', '#b8c2d4', '#88C0D0', '#81A1C1', '#A3BE8C', '#4C566A', '#2E3440'], { t: { radius: 8, shadow: .4 } })
];
const defs = () => ({ current: null, def: 'day', start: false, enabled: {}, fav: [], order: [], names: {}, custom: {}, anim: { on: true, intensity: .7, speed: 1, opacity: .55, bright: 1 } });
let S = defs(), cur = null, draft = null, fxStop = null, cv = null, styleEl = null, flight = null, chain = Promise.resolve(), want = null, softT = 0;
const adapters = {}, mqRm = matchMedia('(prefers-reduced-motion: reduce)');
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') return Object.assign(defs(), s, { anim: Object.assign(defs().anim, s.anim) }); } catch (e) {} return defs(); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const emit = (n, d) => D.dispatchEvent(new CustomEvent('supertheme:' + n, { detail: d }));
const ready = f => D.readyState !== 'loading' ? f() : D.addEventListener('DOMContentLoaded', f, { once: true });

/* ---------- cor e validação ---------- */
const rgb = h => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h.slice(0, 6), 16); return isNaN(n) ? null : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const lum = h => { const c = rgb(h); if (!c) return 0; const a = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const hexA = (h, a) => { const c = rgb(h) || [0, 0, 0]; return 'rgba(' + c.join(',') + ',' + a + ')'; };
function normalize(d) { if (d.noMotion && d.fx && d.fx !== 'none') d = Object.assign({}, d, { fx: 'none' }); if (d.fx && !FXLIST[d.fx]) d = Object.assign({}, d, { fx: 'none' }); return d; }
function validate(d) {
  const t = d.t, out = []; let r = ratio(t.text, t.bg);
  if (r < 4.5) out.push({ lv: r < 3 ? 'err' : 'warn', msg: 'Contraste texto/fundo ' + r.toFixed(1) + ':1 (recomendado ≥ 4.5:1).' });
  r = ratio(t.onPrimary, t.primary); if (r < 4.5) out.push({ lv: r < 3 ? 'err' : 'warn', msg: 'Contraste texto do botão/cor primária ' + r.toFixed(1) + ':1 (recomendado ≥ 4.5:1).' });
  r = ratio(t.muted, t.surface); if (r < 4.5) out.push({ lv: 'warn', msg: 'Contraste do texto secundário ' + r.toFixed(1) + ':1 sobre a superfície.' });
  if (d.noMotion && d.fx && d.fx !== 'none') out.push({ lv: 'err', msg: 'Este tema não admite animações automáticas (acessibilidade): o efeito será desativado.' });
  if (d.fx === 'matrix' && lum(t.bg) > .4) out.push({ lv: 'warn', msg: 'A chuva de caracteres rende melhor em fundos escuros.' });
  if (d.fx && !FXLIST[d.fx]) out.push({ lv: 'err', msg: 'Efeito desconhecido: ' + d.fx });
  return out;
}

/* ---------- registro ---------- */
function registry() {
  const m = {}, add = t => { m[t.id] = t; };
  BUILTIN.forEach(add); (BOOT.themes || []).forEach(add); Object.keys(S.custom).forEach(k => add(S.custom[k])); if (draft) add(draft); return m;
}
const resolve = id => ALIAS[id] || id;
function getTheme(id) { id = resolve(id); const t = registry()[id]; return !t ? null : S.names[id] ? Object.assign({}, t, { name: S.names[id] }) : t; }
function all() {
  const m = registry(), ids = Object.keys(m).filter(k => k !== '__draft__'), o = S.order;
  ids.sort((a, b) => { const x = o.indexOf(a), y = o.indexOf(b); return (x < 0 ? 999 : x) - (y < 0 ? 999 : y) || ids.indexOf(a) - ids.indexOf(b); });
  return ids.map(getTheme);
}
const isOn = id => S.enabled[id] !== false && (!BOOT.only || BOOT.only.indexOf(id) >= 0);
const visible = () => all().filter(t => isOn(t.id));

/* ---------- CSS dos tokens ---------- */
function cssVars(t) {
  const k = +t.shadow || 0, v = { bg: t.bg, surface: t.surface, surface2: t.surface2, text: t.text, muted: t.muted, primary: t.primary, secondary: t.secondary, accent: t.accent, border: t.border, 'on-primary': t.onPrimary, font: t.font, mono: t.mono, 'head-ls': t.headLs, radius: t.radius + 'px', 'border-w': t.borderW + 'px', shadow: '0 ' + Math.round(8 * k) + 'px ' + Math.round(26 * k) + 'px rgba(0,0,0,' + (.3 * k).toFixed(2) + ')', glow: t.glow, space: t.space };
  return Object.keys(v).map(n => '--st-' + n + ':' + v[n]).join(';');
}
const css = t => 'html[data-st-theme="' + t.id + '"]{' + cssVars(t.t) + ';color-scheme:' + (lum(t.t.bg) < .35 ? 'dark' : 'light') + '}';

/* ---------- motor de efeitos (Canvas 2D + requestAnimationFrame; um único loop por vez) ---------- */
const motion = t => S.anim.on && !mqRm.matches && !(t && t.noMotion);
function loop(draw, size) {
  let id = 0, last = 0, on = true; addEventListener('resize', size);
  const f = ts => { if (!on) return; const dt = Math.min(50, ts - last || 16); last = ts; draw(ts, dt); id = requestAnimationFrame(f); };
  id = requestAnimationFrame(f);
  return () => { on = false; cancelAnimationFrame(id); removeEventListener('resize', size); };
}
const FX = {
  matrix(c, o, t) {
    const x = c.getContext('2d'), fs = 16, G = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789ABCDEF<>/{}[]=+*'.split(''); let w, h, cols, y, on, acc = 0;
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; cols = Math.ceil(w / fs); y = []; on = []; for (let i = 0; i < cols; i++) { y[i] = Math.random() * -40; on[i] = Math.random() < .12 + .88 * o.intensity; } x.fillStyle = t.bg; x.fillRect(0, 0, w, h); };
    size();
    return loop((ts, dt) => {
      acc += dt * o.speed; if (acc < 45) return; acc = 0;
      x.fillStyle = hexA(t.bg, .1); x.fillRect(0, 0, w, h); x.font = fs + 'px monospace';
      for (let i = 0; i < cols; i++) { if (!on[i]) continue; x.fillStyle = Math.random() < .06 ? t.text : t.primary; x.fillText(G[Math.random() * G.length | 0], i * fs, y[i] * fs); if (y[i] * fs > h && Math.random() > .975) y[i] = 0; y[i]++; }
    }, size);
  },
  synth(c, o, t) {
    const x = c.getContext('2d'); let w, h, hz, st = [], z = 0;
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; hz = h * .56; st = []; for (let i = 0; i < 20 + 90 * o.intensity; i++) st.push([Math.random() * w, Math.random() * hz * .9, Math.random() * 1.4 + .4, Math.random() * 6.28]); };
    size();
    return loop((ts, dt) => {
      z = (z + dt * .0006 * o.speed) % 1;
      let g = x.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, t.bg); g.addColorStop(1, t.surface2); x.fillStyle = g; x.fillRect(0, 0, w, hz);
      x.fillStyle = t.text; st.forEach(s => { x.globalAlpha = .3 + .7 * Math.abs(Math.sin(ts / 900 + s[3])); x.fillRect(s[0], s[1], s[2], s[2]); }); x.globalAlpha = 1;
      const r = Math.min(w, h) * .2, cx = w / 2, cy = hz - r * .45; g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, t.accent); g.addColorStop(1, t.primary);
      x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 6.283); x.clip(); x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); x.fillStyle = t.bg; for (let k = 0; k < 5; k++) x.fillRect(cx - r, cy + r * (.02 + k * .1), 2 * r, 1.5 + k * 2.2); x.restore();
      x.fillStyle = t.bg; x.fillRect(0, hz, w, h - hz); x.strokeStyle = t.secondary; x.shadowColor = t.secondary; x.shadowBlur = 6; x.beginPath();
      for (let k = -20; k <= 20; k++) { x.moveTo(cx + k * 8, hz); x.lineTo(cx + k * w / 14, h); }
      for (let k = 0; k < 14; k++) { const p = (k + z) / 14, yy = hz + (h - hz) * p * p; x.moveTo(0, yy); x.lineTo(w, yy); } x.stroke();
      x.fillStyle = t.primary; x.shadowColor = t.primary; x.shadowBlur = 14; x.fillRect(0, hz - 1, w, 2); x.shadowBlur = 0;
    }, size);
  },
  leaves(c, o, t) {
    const x = c.getContext('2d'), cl = [t.primary, t.secondary, t.accent]; let w, h, L = [];
    const mk = r => ({ x: Math.random() * w, y: r ? Math.random() * h : -20, s: 6 + Math.random() * 10, a: Math.random() * 6.28, v: .3 + Math.random() * .6, d: Math.random() * 6.28, c: cl[Math.random() * 3 | 0] });
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; L = Array.from({ length: 10 + 50 * o.intensity | 0 }, () => mk(true)); };
    size();
    return loop((ts, dt) => {
      x.clearRect(0, 0, w, h);
      L.forEach((l, j) => {
        l.y += l.v * dt * .06 * o.speed; l.x += Math.sin(ts / 1500 + l.d) * .4 * o.speed; l.a += .0012 * dt * o.speed; if (l.y > h + 20) L[j] = mk(false);
        x.save(); x.translate(l.x, l.y); x.rotate(l.a); x.globalAlpha = .55; x.fillStyle = l.c; x.beginPath(); x.ellipse(0, 0, l.s, l.s * .45, 0, 0, 6.283); x.fill();
        x.globalAlpha = .4; x.strokeStyle = t.bg; x.beginPath(); x.moveTo(-l.s, 0); x.lineTo(l.s, 0); x.stroke(); x.restore();
      });
    }, size);
  }
};
function fxHalt() { if (fxStop) { fxStop(); fxStop = null; } if (cv) { cv.width = 0; cv.remove(); cv = null; } }
function fxRun(t) {
  fxHalt(); const f = FX[t.fx]; if (!f || !motion(t) || !D.body) return;
  cv = D.createElement('canvas'); cv.id = 'st-fx'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv);
  fxStop = f(cv, { intensity: S.anim.intensity, speed: S.anim.speed }, t.t);
}
function applyVars() {
  H.style.setProperty('--st-fx-opacity', S.anim.opacity); H.style.setProperty('--st-bright', S.anim.bright); H.style.setProperty('--st-speed', S.anim.speed);
  const t = getTheme(cur); H.setAttribute('data-st-motion', motion(t) ? 'on' : 'off');
}

/* ---------- aplicação de um tema ---------- */
function commit(id, soft) {
  const t = normalize(getTheme(id)), prev = cur; cur = id;
  if (!styleEl) { styleEl = D.createElement('style'); styleEl.id = 'st-theme-css'; (D.head || H).appendChild(styleEl); }
  styleEl.textContent = css(t);
  H.setAttribute('data-st-theme', id); H.setAttribute('data-st-fx', t.fx || 'none'); H.setAttribute('data-st-engine', t.engine || '');
  applyVars();
  if (soft) { clearTimeout(softT); softT = setTimeout(() => fxRun(t), 220); } else { clearTimeout(softT); fxRun(t); }
  if (id !== '__draft__') { S.current = id; save(); }
  emit('change', { id, prev, theme: t });
}
const ctx = { commit: id => commit(id) };
function run(id) {
  const t = getTheme(id), pt = getTheme(cur), pe = pt && pt.engine, ne = t.engine;
  if (id === cur) return Promise.resolve(true);
  const p = pe && pe !== ne && adapters[pe] && adapters[pe].leave ? Promise.resolve(adapters[pe].leave(t, ctx)) : Promise.resolve();
  return p.then(() => {
    if (!ne) { commit(id); return true; }
    const a = adapters[ne]; if (!a) { console.warn('[SuperTheme] adaptador ausente:', ne); return false; }
    flight = a;
    return Promise.resolve(a.enter(t, ctx)).then(ok => { flight = null; return ok; }, e => { flight = null; console.error('[SuperTheme]', e); return false; });
  });
}
function setTheme(id) {
  id = resolve(id); if (!getTheme(id) || id === '__draft__') return Promise.resolve(false);
  want = id; if (flight && flight.cancel) flight.cancel();
  return (chain = chain.then(() => { if (want !== id) return false; want = null; return run(id); }).catch(e => { console.error('[SuperTheme]', e); return false; }));
}
function pickBoot() {
  let id = resolve((!S.start && S.current) || S.def);
  if (!getTheme(id) || !isOn(id)) id = resolve(S.def);
  if (!getTheme(id) || !isOn(id)) id = visible()[0] ? visible()[0].id : 'day';
  return id;
}
function registerAdapter(name, a) {
  adapters[name] = a; const t = getTheme(cur);
  if (t && t.engine === name && !a._booted) { a._booted = true; ready(() => a.boot ? a.boot(t, ctx) : a.enter(t, ctx)); }
}
const loadScript = src => new Promise((res, rej) => { const s = D.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Falha ao carregar ' + src)); D.head.appendChild(s); });
const loadCss = href => { if (!D.querySelector('link[href="' + href + '"]')) { const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = href; D.head.appendChild(l); } };

/* ---------- API pública ---------- */
const mutate = fn => { fn(S); save(); emit('update'); };
function setFx(o) { mutate(s => Object.assign(s.anim, o)); applyVars(); fxRun(normalize(getTheme(cur))); if (adapters.daynight && adapters.daynight.setAnimations) adapters.daynight.setAnimations(S.anim.on); }
function preview(d) { draft = normalize(Object.assign({}, d, { id: '__draft__', t: Object.assign({}, BASE, d.t) })); commit('__draft__', true); }
function endPreview() { if (!draft) return; draft = null; const id = getTheme(S.current) && !getTheme(S.current).engine ? S.current : resolve(S.def); commit(id); }
function importData(o, replace) {
  if (!o || o.schema !== 'super-theme-experience') throw new Error('Arquivo inválido: schema "super-theme-experience" ausente.');
  let n = 0; (o.themes || []).forEach(d => {
    if (!d || !d.t || !d.id) return; const id = BUILTIN.some(b => b.id === d.id) || S.custom[d.id] && !replace ? 'custom-' + String(d.id).replace(/[^a-z0-9-]/gi, '') + '-' + Math.random().toString(36).slice(2, 6) : d.id;
    S.custom[id] = Object.assign({}, d, { id, engine: undefined, t: Object.assign({}, BASE, d.t) }); n++;
  });
  if (o.settings && replace) S = Object.assign(defs(), o.settings, { custom: Object.assign({}, S.custom, o.settings.custom), anim: Object.assign(defs().anim, o.settings.anim) });
  save(); emit('update'); return n;
}
function reset() {
  if (flight && flight.cancel) flight.cancel();
  return chain.then(() => { try { localStorage.removeItem(KEY); } catch (e) {} S = defs(); draft = null; emit('update'); return setTheme(S.def); });
}
const API = {
  version: VER, FONTS, KEYS, FXLIST, BASE, paths: Object.assign({ daynight: 'vendor/day-night-experience/component/day-night', alien: 'vendor/alien-invasion/js/alien-theme.js', zip: 'vendor/day-night-experience/tools/zip.js' }, BOOT.paths),
  setTheme, getCurrentTheme: () => cur === '__draft__' ? S.current : cur, getTheme, list: all, visible, isOn, css, validate, ratio, lum, normalize,
  setAnimations(b) { setFx({ on: !!b }); return !!b; }, getAnimations: () => S.anim.on && !mqRm.matches, setFx, settings: () => S, mutate, preview, endPreview, importData, reset,
  isBusy: () => !!flight, cancel: () => { if (flight && flight.cancel) return flight.cancel(); },
  on: (n, f) => D.addEventListener('supertheme:' + n, f), off: (n, f) => D.removeEventListener('supertheme:' + n, f),
  registerAdapter, load: { script: loadScript, css: loadCss }, ready
};
W.SuperTheme = API;
S = load(); if (BOOT.def) S.def = BOOT.def; if (BOOT.start) S.start = true;
commit(pickBoot());
mqRm.addEventListener && mqRm.addEventListener('change', () => { applyVars(); fxRun(normalize(getTheme(cur))); });
ready(() => fxRun(normalize(getTheme(cur))));
})(window);
