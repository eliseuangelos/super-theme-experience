/*! SUPER THEME EXPERIENCE — seletor em pincel + Theme Builder
 *  Criado e mantido por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/ | MIT
 *  Renderizado em Shadow DOM: os estilos dos temas (inclusive o tema global do Alien Invasion) não o afetam. */
(function (W) {
'use strict';
const ST = W.SuperTheme, D = document;
if (!ST) return;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CATS = ['Clássicos', 'Tecnológicos', 'Futuristas', 'Naturais', 'Minimalistas', 'Desenvolvimento', 'Acessibilidade', 'Personalizados'];
const COLORS = { bg: 'Fundo', surface: 'Superfície', surface2: 'Superfície 2', text: 'Texto', muted: 'Texto secundário', primary: 'Primária', secondary: 'Secundária', accent: 'Destaque', border: 'Borda', onPrimary: 'Texto no botão' };
const GROUPS = { colors: ST.KEYS, type: ['font', 'mono', 'headLs'], shape: ['radius', 'borderW', 'shadow', 'glow', 'space'] };
const SLIDERS = [['radius', 'Raio das bordas (px)', 0, 32, 1], ['borderW', 'Espessura da borda (px)', 0, 4, 1], ['shadow', 'Sombras', 0, 2, .05], ['glow', 'Brilho neon', 0, 2, .1], ['space', 'Espaçamento', .75, 1.5, .05]];
const FXS = [['intensity', 'Intensidade dos efeitos', .1, 1, .05], ['speed', 'Velocidade', .25, 3, .05], ['bright', 'Brilho dos efeitos', .5, 1.5, .05], ['opacity', 'Opacidade dos efeitos', 0, 1, .05]];
const FONTN = { sans: 'Sans-serif moderna', swiss: 'Suíça (Helvetica)', serif: 'Serifada', round: 'Arredondada', mono: 'Monoespaçada' };

const CSS = `
:host{all:initial;position:fixed;z-index:2147483647;right:0;bottom:0;width:0;height:0;font:14px/1.45 var(--st-font,system-ui,sans-serif);color:var(--st-text,#111)}
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:3px solid var(--st-accent,#f59e0b);outline-offset:2px}
.brush{position:fixed;right:20px;bottom:20px;width:56px;height:56px;border-radius:50%;border:2px solid var(--st-primary,#2563eb);background:var(--st-primary,#2563eb);color:var(--st-on-primary,#fff);display:grid;place-items:center;box-shadow:0 6px 22px rgba(0,0,0,.35),0 0 calc(18px*var(--st-glow,0)) var(--st-primary,#2563eb);transition:transform .24s cubic-bezier(.2,.8,.2,1),background-color .3s}
.brush svg{width:28px;height:28px}.brush:hover{transform:scale(1.08)}.brush.open{transform:rotate(-25deg) scale(1.08)}
.panel{position:fixed;right:20px;bottom:88px;width:min(390px,calc(100vw - 24px));max-height:min(72vh,660px);display:flex;flex-direction:column;background:var(--st-surface,#fff);color:var(--st-text,#111);border:var(--st-border-w,1px) solid var(--st-primary,#2563eb);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45)}
.panel[hidden],.bd[hidden],[hidden]{display:none!important}
.panel>header{display:flex;align-items:center;gap:.5rem;padding:.7rem .9rem;border-bottom:1px solid var(--st-border,#ccc)}
.panel>header b{font-size:1rem}.cur{flex:1;color:var(--st-muted,#666);font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ib{width:34px;height:34px;border-radius:10px;border:1px solid var(--st-border,#ccc);background:var(--st-surface2,#eee)}.ib[aria-pressed=true]{background:var(--st-primary,#2563eb);color:var(--st-on-primary,#fff)}
.list{overflow:auto;padding:.3rem .6rem .6rem}h4{margin:.8rem 0 .3rem;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--st-secondary,#0ea5e9)}
.row{display:flex;gap:.3rem;align-items:stretch;margin:.2rem 0}
.th{flex:1;min-width:0;display:grid;grid-template-columns:auto auto 1fr auto;gap:.6rem;align-items:center;text-align:left;padding:.5rem .6rem;border-radius:12px;border:1px solid var(--st-border,#ccc);background:var(--st-surface2,#eee)}
.th:hover{border-color:var(--st-primary,#2563eb)}.th[aria-current=true]{border:2px solid var(--st-primary,#2563eb);background:color-mix(in srgb,var(--st-primary,#2563eb) 14%,var(--st-surface,#fff))}
.pal{display:flex;width:42px;height:26px;border-radius:7px;overflow:hidden;border:1px solid rgba(128,128,128,.5)}.pal i{flex:1}.ic{font-size:1.2rem}
.tx{min-width:0}.tx b{display:block}.tx small{display:block;color:var(--st-muted,#666);font-size:.74rem;line-height:1.3}.ck{color:var(--st-primary,#2563eb);font-weight:800}
.fav{width:36px;border-radius:12px;border:1px solid var(--st-border,#ccc);background:transparent;font-size:1.1rem}.fav[aria-pressed=true]{color:var(--st-accent,#f59e0b)}
.panel>footer{padding:.6rem .9rem;border-top:1px solid var(--st-border,#ccc);display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;font-size:.78rem;color:var(--st-muted,#666)}
.pri,.danger,.btn{padding:.45rem .8rem;border-radius:10px;border:1px solid var(--st-primary,#2563eb);background:transparent}.pri{background:var(--st-primary,#2563eb);color:var(--st-on-primary,#fff)}.danger{border-color:#d33;color:#d33}
.bd{position:fixed;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.6);padding:12px}
.box{width:min(940px,100%);max-height:92vh;display:flex;flex-direction:column;background:var(--st-surface,#fff);color:var(--st-text,#111);border:var(--st-border-w,1px) solid var(--st-primary,#2563eb);border-radius:16px}
.box>header{display:flex;gap:.5rem;align-items:center;padding:.7rem 1rem;border-bottom:1px solid var(--st-border,#ccc)}.box>header h2{flex:1;margin:0;font-size:1.1rem}
.tabs{display:flex;gap:.3rem;padding:.5rem 1rem 0}.tabs button{padding:.45rem .9rem;border-radius:10px 10px 0 0;border:1px solid var(--st-border,#ccc);border-bottom:0;background:var(--st-surface2,#eee)}.tabs [aria-selected=true]{background:var(--st-primary,#2563eb);color:var(--st-on-primary,#fff)}
.bb{overflow:auto;padding:1rem;border-top:1px solid var(--st-border,#ccc)}.hint{color:var(--st-muted,#666);margin-top:0}
table{width:100%;border-collapse:collapse}th,td{padding:.3rem .4rem;text-align:left;border-bottom:1px solid var(--st-border,#ccc)}.nw{white-space:nowrap}.tw{overflow-x:auto}
input[type=text],select{width:100%;padding:.4rem .55rem;border-radius:8px;border:1px solid var(--st-border,#ccc);background:var(--st-surface2,#eee)}input[type=checkbox],input[type=radio]{accent-color:var(--st-primary,#2563eb)}
fieldset{border:1px solid var(--st-border,#ccc);border-radius:12px;margin:0 0 .8rem;padding:.6rem .8rem}legend{padding:0 .4rem;color:var(--st-secondary,#0ea5e9);font-weight:700}label{display:block;margin:.4rem 0}.ck2{display:flex;gap:.5rem;align-items:center;margin:.3rem 0}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}@media(max-width:720px){.g2{grid-template-columns:1fr}}
.cr{display:grid;grid-template-columns:1fr 44px 110px;gap:.4rem;align-items:center;margin:.25rem 0}.cr input[type=color]{width:44px;height:30px;padding:0;border:1px solid var(--st-border,#ccc);border-radius:6px;background:none}[aria-invalid=true]{border-color:#d33!important}
.rg{display:grid;grid-template-columns:1fr auto;gap:0 .6rem}.rg input{grid-column:1/3;width:100%;accent-color:var(--st-primary,#2563eb)}
.val ul{margin:.4rem 0;padding-left:1.1rem}.err{color:#d33}.warn{color:#b45309}.ok{color:#2a8a4a}.save{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}.save input{flex:1;min-width:180px}.msg{color:var(--st-muted,#666)}
.ex{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:.1rem .8rem}.row2{display:flex;gap:.5rem;flex-wrap:wrap}pre{background:var(--st-surface2,#eee);padding:.6rem;border-radius:8px;overflow:auto}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}`;
const BRUSH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8l-3.4-3.4z"/><path d="M7.6 12.4C5 12.4 3.8 14 3.8 16.2c0 1.6-.8 2.7-1.8 3.4 2.9 1 7.2.7 8.4-2.4z" fill="currentColor"/></svg>';
const host = D.createElement('div'); host.id = 'st-root';
const sh = host.attachShadow({ mode: 'open' });
sh.innerHTML = '<style>' + CSS + '</style>' +
  '<button class="brush" aria-label="Abrir seletor de temas" aria-expanded="false" aria-controls="panel" title="Super Theme">' + BRUSH + '</button>' +
  '<section class="panel" id="panel" role="dialog" aria-label="Seletor de temas" hidden><header><b>Super Theme</b><span class="cur"></span>' +
  '<button class="ib" data-act="anim" aria-pressed="true" aria-label="Animações" title="Animações">✨</button><button class="ib" data-act="builder" aria-label="Abrir Theme Builder" title="Theme Builder">🛠</button></header>' +
  '<div class="list" role="group" aria-label="Temas"></div><footer><button class="danger" data-act="cancel" hidden>Cancelar invasão (Esc)</button><span class="live" role="status" aria-live="polite"></span></footer></section>' +
  '<div class="bd" hidden><div class="box" role="dialog" aria-modal="true" aria-label="Super Theme Builder"><header><h2>🛠 Super Theme Builder</h2><button class="ib" data-act="close" aria-label="Fechar">✕</button></header>' +
  '<div class="tabs" role="tablist"><button role="tab" data-act="tab" data-tab="themes">Temas</button><button role="tab" data-act="tab" data-tab="editor">Editor</button><button role="tab" data-act="tab" data-tab="export">Exportar / Importar</button></div><div class="bb"></div></div></div>';
D.body.appendChild(host);
const $ = s => sh.querySelector(s), brush = $('.brush'), panel = $('#panel'), list = $('.list'), bd = $('.bd'), bb = $('.bb'), live = $('.live');
let isOpen = false, tab = 'themes', dr = null;
const rm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const say = t => { live.textContent = ''; live.textContent = t; };
const msg = t => { const m = bb.querySelector('.msg'); if (m) m.textContent = t; };

/* ---------- seletor ---------- */
function render() {
  const cur = ST.getCurrentTheme(), S = ST.settings(), vis = ST.visible(), fav = vis.filter(t => S.fav.includes(t.id)), keep = sh.activeElement && sh.activeElement.dataset;
  const row = t => '<div class="row"><button class="th" data-act="pick" data-id="' + t.id + '" aria-current="' + (t.id === cur) + '"><span class="pal">' + ['bg', 'surface', 'primary', 'secondary', 'accent'].map(k => '<i style="background:' + t.t[k] + '"></i>').join('') + '</span><span class="ic" aria-hidden="true">' + t.icon + '</span><span class="tx"><b>' + esc(t.name) + '</b><small>' + esc(t.desc) + '</small></span><span class="ck" aria-hidden="true">' + (t.id === cur ? '✓' : '') + '</span></button>' +
    '<button class="fav" data-act="fav" data-id="' + t.id + '" aria-pressed="' + S.fav.includes(t.id) + '" aria-label="Favoritar ' + esc(t.name) + '">' + (S.fav.includes(t.id) ? '★' : '☆') + '</button></div>';
  let h = fav.length ? '<h4>⭐ Favoritos</h4>' + fav.map(row).join('') : '';
  CATS.forEach(c => { const l = vis.filter(t => t.cat === c); if (l.length) h += '<h4>' + c + '</h4>' + l.map(row).join(''); });
  list.innerHTML = h;
  const t = ST.getTheme(cur); $('.cur').textContent = t ? t.icon + ' ' + t.name : '';
  $('[data-act=anim]').setAttribute('aria-pressed', String(ST.getAnimations()));
  if (keep && keep.act && keep.id) { const b = list.querySelector('[data-act=' + keep.act + '][data-id="' + keep.id + '"]'); if (b) b.focus(); }
}
function open(b) {
  if (b === isOpen) return; isOpen = b; brush.setAttribute('aria-expanded', String(b)); brush.classList.toggle('open', b);
  brush.setAttribute('aria-label', b ? 'Fechar seletor de temas' : 'Abrir seletor de temas');
  if (b) {
    panel.hidden = false; render();
    if (!rm()) panel.animate([{ opacity: 0, transform: 'translateY(14px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
    const c = list.querySelector('[aria-current=true]') || list.querySelector('.th'); c && c.focus();
  } else {
    const end = () => { if (!isOpen) panel.hidden = true; };
    if (rm()) end(); else panel.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(14px) scale(.95)' }], { duration: 170, easing: 'ease-in' }).onfinish = end;
    brush.focus();
  }
}
function pick(id) {
  const t = ST.getTheme(id); if (!t) return; if (!bd.hidden && dr) ST.endPreview();
  if (t.engine === 'alien') $('[data-act=cancel]').hidden = false;
  panel.setAttribute('aria-busy', 'true');
  ST.setTheme(id).then(ok => { $('[data-act=cancel]').hidden = true; panel.removeAttribute('aria-busy'); if (ST.getCurrentTheme() === id) say('Tema ' + t.name + ' ativado'); else if (!ok) say('Troca de tema cancelada'); });
}
panel.addEventListener('keydown', e => {
  const ks = ['ArrowDown', 'ArrowUp', 'Home', 'End']; if (!ks.includes(e.key)) return;
  const bs = [...list.querySelectorAll('.th')], i = bs.indexOf(sh.activeElement); if (i < 0 && e.key !== 'ArrowDown') return; e.preventDefault();
  bs[e.key === 'Home' ? 0 : e.key === 'End' ? bs.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length].focus();
});

/* ---------- Theme Builder ---------- */
const fontOpts = sel => { const o = Object.keys(ST.FONTS).map(k => '<option value="' + esc(ST.FONTS[k]) + '"' + (ST.FONTS[k] === sel ? ' selected' : '') + '>' + FONTN[k] + '</option>'); if (!Object.values(ST.FONTS).includes(sel)) o.unshift('<option selected value="' + esc(sel) + '">Atual</option>'); return o.join(''); };
const colorRow = k => '<div class="cr"><span>' + COLORS[k] + '</span><input type="color" data-c="' + k + '" value="' + dr.t[k].slice(0, 7) + '" aria-label="' + COLORS[k] + ' (seletor)"><input type="text" data-c="' + k + '" value="' + dr.t[k] + '" maxlength="9" spellcheck="false" aria-label="' + COLORS[k] + ' (HEX)"></div>';
const range = (kind, s) => { const v = kind === 't' ? dr.t[s[0]] : ST.settings().anim[s[0]]; return '<label class="rg"><span>' + s[1] + '</span><output>' + v + '</output><input type="range" data-r="' + kind + ':' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + v + '"></label>'; };
const valHtml = () => { const v = ST.validate(dr); return '<ul>' + (v.length ? v.map(x => '<li class="' + x.lv + '">' + (x.lv === 'err' ? '⛔ ' : '⚠ ') + esc(x.msg) + '</li>').join('') : '<li class="ok">✔ Sem avisos de contraste ou compatibilidade.</li>') + '</ul>'; };
function tabThemes() {
  const S = ST.settings(), L = ST.list();
  return '<p class="hint">Escolha quais experiências aparecem no seletor, defina o padrão, favorite, reordene e renomeie.</p><div class="tw"><table><thead><tr><th>Ativo</th><th></th><th>Nome</th><th>Padrão</th><th>Fav.</th><th>Ordem</th></tr></thead><tbody>' +
    L.map((t, i) => '<tr data-id="' + t.id + '"><td><input type="checkbox" data-f="en" ' + (ST.isOn(t.id) ? 'checked' : '') + ' aria-label="Ativar ' + esc(t.name) + '"></td><td aria-hidden="true">' + t.icon + '</td><td><input type="text" data-f="name" value="' + esc(t.name) + '" aria-label="Nome do tema ' + esc(t.name) + '"></td><td><input type="radio" name="def" data-f="def" ' + (S.def === t.id ? 'checked' : '') + ' aria-label="Tema padrão: ' + esc(t.name) + '"></td>' +
      '<td><button class="ib" data-act="bfav" aria-pressed="' + S.fav.includes(t.id) + '" aria-label="Favoritar ' + esc(t.name) + '">' + (S.fav.includes(t.id) ? '★' : '☆') + '</button></td><td class="nw"><button class="ib" data-act="up" ' + (i ? '' : 'disabled') + ' aria-label="Subir">↑</button> <button class="ib" data-act="down" ' + (i < L.length - 1 ? '' : 'disabled') + ' aria-label="Descer">↓</button>' + (t.id.startsWith('custom-') ? ' <button class="ib" data-act="del" aria-label="Excluir ' + esc(t.name) + '">🗑</button>' : '') + '</td></tr>').join('') +
    '</tbody></table></div><label class="ck2"><input type="checkbox" data-f="start" ' + (S.start ? 'checked' : '') + '> Sempre iniciar no tema padrão (ignorar o último tema usado)</label><p><button class="danger" data-act="resetall">Restaurar configurações originais</button> <span class="msg" role="status"></span></p>';
}
function tabEditor() {
  if (!dr) return '<p class="hint">Preparando o editor…</p>';
  const src = dr.src || {}, all = ST.list(), base = ST.list().filter(t => !t.engine);
  const sel = (g, l) => '<label>' + l + '<select data-src="' + g + '"><option value="">— manter atual —</option>' + all.map(t => '<option value="' + t.id + '"' + (src[g] === t.id ? ' selected' : '') + '>' + t.icon + ' ' + esc(t.name) + '</option>').join('') + '</select></label>';
  return '<p class="hint">Todas as alterações aparecem ao vivo na página. Os motores originais (Day, Night, Alien) não são misturados: só suas cores podem ser reutilizadas.</p><div class="g2"><div>' +
    '<label>Tema base<select data-base>' + base.map(t => '<option value="' + t.id + '"' + (dr.base === t.id ? ' selected' : '') + '>' + t.icon + ' ' + esc(t.name) + '</option>').join('') + '</select></label>' +
    '<fieldset><legend>Combinar propriedades de outros temas</legend>' + sel('colors', 'Cores') + sel('type', 'Tipografia') + sel('shape', 'Forma, bordas e sombras') +
    '<label>Efeito de animação<select data-fx>' + Object.keys(ST.FXLIST).map(k => '<option value="' + k + '"' + (dr.fx === k ? ' selected' : '') + '>' + esc(ST.FXLIST[k]) + '</option>').join('') + '</select></label></fieldset>' +
    '<fieldset><legend>Fontes</legend><label>Texto<select data-font="font">' + fontOpts(dr.t.font) + '</select></label><label>Código / mono<select data-font="mono">' + fontOpts(dr.t.mono) + '</select></label></fieldset></div><div>' +
    '<fieldset><legend>Cores</legend>' + ST.KEYS.map(colorRow).join('') + '</fieldset><fieldset><legend>Forma, sombras e espaçamento</legend>' + SLIDERS.map(s => range('t', s)).join('') + '</fieldset>' +
    '<fieldset><legend>Animações (valem para todos os temas)</legend>' + FXS.map(s => range('fx', s)).join('') + '</fieldset></div></div>' +
    '<div class="val" aria-live="polite">' + valHtml() + '</div><div class="save"><input type="text" data-name placeholder="Nome do novo tema" value="' + esc(dr.name || '') + '" aria-label="Nome do novo tema"><button class="pri" data-act="savetheme">Salvar como novo tema</button><button class="btn" data-act="discard">Descartar prévia</button><span class="msg" role="status"></span></div>';
}
function tabExport() {
  return '<p class="hint">Exporte um tema, um tema personalizado, um conjunto ou toda a configuração. Os arquivos funcionam fora desta página.</p><fieldset><legend>Temas a exportar</legend><div class="ex">' +
    ST.list().map(t => '<label class="ck2"><input type="checkbox" data-ex value="' + t.id + '"' + (t.id === ST.getCurrentTheme() ? ' checked' : '') + '> ' + t.icon + ' ' + esc(t.name) + '</label>').join('') +
    '</div><p class="row2"><button class="btn" data-act="exall">Selecionar todos</button><button class="btn" data-act="exnone">Limpar</button></p><label class="ck2"><input type="checkbox" id="exset"> Incluir toda a configuração do sistema (favoritos, ordem, nomes, animações)</label></fieldset>' +
    '<p class="row2">' + ['css', 'js', 'json', 'html', 'zip'].map(f => '<button class="pri" data-act="exp" data-fmt="' + f + '">' + f.toUpperCase() + '</button>').join('') + '</p>' +
    '<fieldset><legend>Importar</legend><input type="file" accept="application/json,.json" data-imp aria-label="Arquivo JSON de temas"><label class="ck2"><input type="checkbox" id="imrep"> Substituir as configurações existentes</label></fieldset><p class="msg" role="status"></p>' +
    '<details><summary>API para outros sites</summary><pre>SuperTheme.setTheme("hacker");\nSuperTheme.setTheme("alien");\nSuperTheme.setTheme("day");\nSuperTheme.getCurrentTheme();\nSuperTheme.setAnimations(true);\nSuperTheme.reset();</pre></details>';
}
function renderBd(focus) {
  bd.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  bb.innerHTML = tab === 'themes' ? tabThemes() : tab === 'editor' ? tabEditor() : tabExport();
  if (focus) { const f = bb.querySelector('input,select,button'); f && f.focus(); }
}
const push = () => { ST.preview(dr); const v = bb.querySelector('.val'); if (v) v.innerHTML = valHtml(); };
function newDraft(id) {
  const b = ST.getTheme(id); dr = { name: '', fx: b.fx, noMotion: !!b.noMotion, base: id, src: {}, t: Object.assign({}, b.t) };
  const c = ST.getTheme(ST.getCurrentTheme()), p = c && c.engine ? ST.setTheme(id) : Promise.resolve();
  return p.then(() => { push(); if (tab === 'editor') renderBd(); });
}
function openBuilder(t) {
  open(false); bd.hidden = false; tab = t || tab;
  if (tab === 'editor' && !dr) { const c = ST.getTheme(ST.getCurrentTheme()); newDraft(c && !c.engine ? c.id : 'minimal'); }
  renderBd(true);
}
function closeBuilder() { bd.hidden = true; if (dr) { ST.endPreview(); dr = null; } brush.focus(); }
function setColor(k, v, el) {
  const row = el.closest('.cr'), old = dr.t[k];
  if (el.type === 'color') v += /^#[0-9a-f]{8}$/i.test(old) ? old.slice(7) : ''; else if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v)) { el.setAttribute('aria-invalid', 'true'); return; }
  el.removeAttribute('aria-invalid'); dr.t[k] = v;
  const pk = row.querySelector('[type=color]'), tx = row.querySelector('[type=text]'); if (el !== pk) pk.value = v.slice(0, 7); if (el !== tx) tx.value = v; push();
}
function manage(el) {
  const tr = el.closest('tr'), id = tr && tr.dataset.id, S = ST.settings(), f = el.dataset.f;
  if (f === 'en') {
    const n = ST.list().filter(t => ST.isOn(t.id)).length;
    if (!el.checked && n <= 1) { el.checked = true; return msg('Mantenha ao menos um tema ativo.'); }
    ST.mutate(s => { s.enabled[id] = el.checked; if (!el.checked && s.def === id) s.def = ST.list().find(t => ST.isOn(t.id)).id; }); renderBd();
  } else if (f === 'def') { ST.mutate(s => { s.def = id; s.enabled[id] = true; }); renderBd(); }
  else if (f === 'name') ST.mutate(s => { if (el.value.trim()) s.names[id] = el.value.trim(); else delete s.names[id]; });
  else if (f === 'start') ST.mutate(s => { s.start = el.checked; });
  render();
}
const ACTS = {
  pick: (b, id) => pick(id),
  fav: (b, id) => { ST.mutate(s => { const i = s.fav.indexOf(id); i < 0 ? s.fav.push(id) : s.fav.splice(i, 1); }); render(); },
  anim: () => { ST.setAnimations(!ST.getAnimations()); render(); },
  builder: () => openBuilder(),
  cancel: () => ST.cancel(),
  close: closeBuilder,
  tab: b => { tab = b.dataset.tab; if (tab === 'editor' && !dr) { const c = ST.getTheme(ST.getCurrentTheme()); newDraft(c && !c.engine ? c.id : 'minimal'); } else if (tab !== 'editor' && dr) { ST.endPreview(); dr = null; } renderBd(); },
  bfav: b => { ACTS.fav(b, b.closest('tr').dataset.id); renderBd(); },
  up: b => move(b, -1), down: b => move(b, 1),
  del: b => { const id = b.closest('tr').dataset.id; ST.mutate(s => { delete s.custom[id]; delete s.enabled[id]; s.fav = s.fav.filter(x => x !== id); s.order = s.order.filter(x => x !== id); if (s.def === id) s.def = 'day'; }); if (ST.getCurrentTheme() === id) ST.setTheme(ST.settings().def); renderBd(); render(); },
  resetall: b => { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Clique de novo para confirmar'; return; } dr = null; ST.reset().then(() => { renderBd(); render(); msg('Configurações originais restauradas.'); }); },
  discard: () => newDraft((dr && dr.base) || 'minimal'),
  savetheme: () => {
    const name = (dr.name || '').trim() || 'Tema ' + (Object.keys(ST.settings().custom).length + 1), slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 't';
    const id = 'custom-' + slug + '-' + Math.random().toString(36).slice(2, 6), d = { id, name, cat: 'Personalizados', icon: '🎨', desc: 'Tema híbrido criado no Theme Builder.', fx: dr.fx, noMotion: dr.noMotion, src: dr.src, t: dr.t };
    ST.mutate(s => { s.custom[id] = d; s.enabled[id] = true; }); ST.endPreview(); dr = null; ST.setTheme(id).then(() => { render(); newDraft(id); msg('Tema “' + name + '” salvo e aplicado.'); });
  },
  exall: () => bb.querySelectorAll('[data-ex]').forEach(c => { c.checked = true; }), exnone: () => bb.querySelectorAll('[data-ex]').forEach(c => { c.checked = false; }),
  exp: b => {
    const ids = [...bb.querySelectorAll('[data-ex]:checked')].map(c => c.value); msg('Gerando…');
    W.SuperThemeExport.download(b.dataset.fmt, ids, { all: $('#exset').checked }).then(f => msg('Exportado (' + b.dataset.fmt.toUpperCase() + '): ' + f.length + ' arquivo(s).'), e => msg('Erro: ' + e.message));
  }
};
function move(b, d) {
  const ids = ST.list().map(t => t.id), id = b.closest('tr').dataset.id, i = ids.indexOf(id), j = i + d; if (j < 0 || j >= ids.length) return;
  ids.splice(j, 0, ids.splice(i, 1)[0]); ST.mutate(s => { s.order = ids; }); renderBd(); render();
}
sh.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && ACTS[b.dataset.act]) ACTS[b.dataset.act](b, b.dataset.id); });
brush.addEventListener('click', () => open(!isOpen));
sh.addEventListener('input', e => {
  const el = e.target; if (bd.hidden || !dr) return;
  if (el.dataset.c) setColor(el.dataset.c, el.value, el);
  else if (el.dataset.r) { const [kind, k] = el.dataset.r.split(':'), v = +el.value; el.parentNode.querySelector('output').textContent = v; if (kind === 't') { dr.t[k] = v; push(); } else ST.setFx({ [k]: v }); }
  else if (el.dataset.name !== undefined) dr.name = el.value;
});
sh.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.f) return manage(el);
  if (el.dataset.imp !== undefined) { const f = el.files[0]; if (!f) return; return f.text().then(tx => { const n = ST.importData(JSON.parse(tx), $('#imrep').checked); renderBd(); render(); msg('Importação concluída: ' + n + ' tema(s).'); }).catch(er => msg('Erro ao importar: ' + er.message)); }
  if (!dr || bd.hidden) return;
  if (el.dataset.base !== undefined) newDraft(el.value);
  else if (el.dataset.src !== undefined) {
    const g = el.dataset.src; dr.src[g] = el.value; if (el.value) { const s = ST.getTheme(el.value); GROUPS[g].forEach(k => { dr.t[k] = s.t[k]; }); }
    dr.noMotion = [dr.src.colors || dr.base, dr.src.shape || dr.base].some(i => ST.getTheme(i).noMotion); push(); renderBd();
  } else if (el.dataset.fx !== undefined) { dr.fx = el.value; push(); }
  else if (el.dataset.font) { dr.t[el.dataset.font] = el.value; push(); }
});
D.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!bd.hidden) closeBuilder(); else if (isOpen && !ST.isBusy()) open(false); }
  if (e.key === 'Tab' && !bd.hidden) { const f = [...bd.querySelectorAll('button:not([disabled]),input,select')].filter(x => !x.closest('[hidden]')); if (!f.length) return; const a = sh.activeElement, i = f.indexOf(a); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
}, true);
ST.on('change', render); ST.on('update', render); render();
W.SuperThemeUI = { open, openBuilder, closeBuilder, render, host };
})(window);
