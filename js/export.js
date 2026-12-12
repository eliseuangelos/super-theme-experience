/*! SUPER THEME EXPERIENCE — exportação | Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/ | MIT */
(function (W) {
'use strict';
const ST = W.SuperTheme, D = document;
if (!ST) return;
const get = async p => {
  const r = await fetch(new URL(p, D.baseURI));
  if (!r.ok) throw new Error('Não foi possível ler ' + p + ' (' + r.status + '). A exportação lê os arquivos do projeto: use GitHub Pages ou um servidor estático local.');
  return r.text();
};
const def = id => { const t = ST.getTheme(id); return { id: t.id, name: t.name, cat: t.cat, icon: t.icon, desc: t.desc, fx: t.fx, noMotion: !!t.noMotion, engine: t.engine, mode: t.mode, t: t.t }; };
const VENDOR = {
  daynight: ['vendor/day-night-experience/component/day-night.js', 'vendor/day-night-experience/component/day-night.css', 'vendor/day-night-experience/LICENSE'],
  alien: ['vendor/alien-invasion/js/alien-theme.js', 'vendor/alien-invasion/LICENSE']
};
function demoHtml(list, eng, inline) {
  const btns = list.map(d => '<button class="btn alt" data-t="' + d.id + '">' + d.icon + ' ' + d.name.replace(/[<&]/g, '') + '</button>').join(' ');
  return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Super Theme Experience — exportação</title>\n' +
    (inline ? '<style>\n' + inline.css + '\n</style>\n<script>\n' + inline.js + '\n</script>' : '<link rel="stylesheet" href="super-theme.css">\n<script src="super-theme.js"></script>') +
    '\n</head><body>\n<header class="nav"><span class="brand">Super Theme Experience</span><nav>' + btns + '</nav></header>\n<main class="wrap"><section class="hero"><p class="eyebrow">exportação</p><h1>Tema aplicado</h1>\n<p class="lead">Escolha um tema acima ou use a API: <code>SuperTheme.setTheme("id")</code>.</p><p class="row"><button class="btn">Primário</button><button class="btn alt">Secundário</button></p></section>\n' +
    '<section class="grid"><article class="card"><h3>Card</h3><p class="muted">Os componentes usam apenas tokens <code>--st-*</code>.</p></article><article class="card"><h3>Formulário</h3><label for="x">Campo</label><input id="x" placeholder="Digite algo"></article></section></main>\n' +
    (eng.length ? '<script src="adapters.js"></script>\n' : '') +
    '<script>document.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){SuperTheme.setTheme(b.dataset.t)}});</script>\n<!-- Criado por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/ -->\n</body></html>\n';
}
async function build(ids, o) {
  o = o || {}; const list = ids.map(def), eng = [...new Set(list.filter(d => d.engine).map(d => d.engine))], files = {};
  const base = await get('css/base.css'), runtime = await get('js/super-theme.js');
  const boot = { themes: list, only: ids, def: ids[0] };
  files['super-theme.css'] = base + '\n/* ---- temas exportados ---- */\n' + ids.map(i => ST.css(ST.getTheme(i))).join('\n') + '\n';
  files['super-theme.js'] = 'window.SuperThemeBoot=' + JSON.stringify(boot) + ';\n' + runtime;
  files['themes.json'] = JSON.stringify({ schema: 'super-theme-experience', version: 1, exportedAt: new Date().toISOString(), themes: list, settings: o.all ? ST.settings() : undefined }, null, 2);
  files['demo.html'] = demoHtml(list, eng);
  if (eng.length) {
    files['adapters.js'] = await get('js/adapters.js');
    for (const e of eng) for (const p of VENDOR[e]) files[p] = await get(p);
  }
  files['README.txt'] = 'SUPER THEME EXPERIENCE — exportação\nCriado, desenvolvido e mantido por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/\n\n' +
    'Uso: <link rel="stylesheet" href="super-theme.css"> + <script src="super-theme.js"></script>\nAPI: SuperTheme.setTheme("' + ids[0] + '"); SuperTheme.getCurrentTheme(); SuperTheme.setAnimations(true); SuperTheme.reset();\n' +
    (eng.length ? 'Os temas Day/Night/Alien exigem também <script src="adapters.js"></script> (depois de super-theme.js) e a pasta vendor/ incluída (projetos originais, licença MIT).\n' : '') + 'Licença: MIT (veja LICENSE nos projetos originais incluídos, quando houver).\n';
  files['_inline'] = demoHtml(list, eng, { css: files['super-theme.css'], js: files['super-theme.js'] });
  return files;
}
const dl = (name, data, type) => {
  const a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: type || 'text/plain;charset=utf-8' })); a.download = name; D.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
};
async function download(fmt, ids, o) {
  if (!ids || !ids.length) throw new Error('Selecione ao menos um tema.');
  const f = await build(ids, o), inl = f._inline; delete f._inline;
  if (fmt === 'css') dl('super-theme.css', f['super-theme.css'], 'text/css');
  else if (fmt === 'js') dl('super-theme.js', f['super-theme.js'], 'text/javascript');
  else if (fmt === 'json') dl('super-theme-themes.json', f['themes.json'], 'application/json');
  else if (fmt === 'html') dl('super-theme-demo.html', inl, 'text/html');
  else if (fmt === 'zip') {
    if (!W.DNZip) await ST.load.script(ST.paths.zip);
    dl('super-theme-experience-export.zip', W.DNZip.build(f, 'super-theme-experience-export'), 'application/zip');
  } else throw new Error('Formato desconhecido: ' + fmt);
  return Object.keys(f);
}
W.SuperThemeExport = { build, download, def };
})(window);
