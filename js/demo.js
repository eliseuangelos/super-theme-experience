/*! SUPER THEME EXPERIENCE — demonstração | Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/ | MIT */
(function () {
'use strict';
const ST = window.SuperTheme, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ENG = { daynight: 'Day & Night (original)', alien: 'Alien Invasion (original)' };

function gallery() {
  const cur = ST.getCurrentTheme(), L = ST.visible();
  $('#gallery').innerHTML = L.map(t => '<article class="card"><div class="mini" style="background:' + t.t.bg + ';color:' + t.t.text + ';font-family:' + esc(t.t.font) + '"><b>' + t.icon + ' ' + esc(t.name) + '</b><span style="color:' + t.t.muted + '">' + esc(t.cat) + '</span><br><i style="background:' + t.t.primary + ';color:' + t.t.onPrimary + '">Botão</i></div>' +
    '<div class="sw" aria-hidden="true">' + ['bg', 'surface', 'primary', 'secondary', 'accent', 'text'].map(k => '<i style="background:' + t.t[k] + '"></i>').join('') + '</div><p class="muted">' + esc(t.desc) + '</p>' +
    '<button class="btn' + (t.id === cur ? '' : ' alt') + '" data-theme="' + t.id + '" type="button" aria-pressed="' + (t.id === cur) + '">' + (t.id === cur ? '✓ Ativo' : 'Aplicar') + '</button></article>').join('');
  $('#tbl').innerHTML = L.map(t => '<tr><td>' + t.icon + ' ' + esc(t.name) + '</td><td>' + (ENG[t.engine] || 'Novo tema') + '</td><td><code>' + esc(t.fx) + '</code></td></tr>').join('');
  filter();
}
function filter() { const q = ($('#q').value || '').toLowerCase(); $$('#tbl tr').forEach(r => { r.hidden = q && !r.textContent.toLowerCase().includes(q); }); }
function bind() {
  const t = ST.getTheme(ST.getCurrentTheme()); if (!t) return;
  $$('[data-bind=name]').forEach(e => { e.textContent = t.name; }); $$('[data-bind=cat]').forEach(e => { e.textContent = t.cat; }); $$('[data-bind=fx]').forEach(e => { e.textContent = t.engine ? 'motor original' : t.fx; });
  const a = ST.settings().anim; $('#anim-on').checked = ST.getAnimations(); $('#fx-int').value = a.intensity; $('#fx-speed').value = a.speed;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-theme]'); if (b) ST.setTheme(b.dataset.theme); });
ST.on('change', () => { gallery(); bind(); }); ST.on('update', () => { gallery(); bind(); });
$('#q').addEventListener('input', filter);
$('#open-builder').addEventListener('click', () => window.SuperThemeUI.openBuilder('editor'));
$('#anim-on').addEventListener('change', e => ST.setAnimations(e.target.checked));
$('#fx-int').addEventListener('input', e => ST.setFx({ intensity: +e.target.value }));
$('#fx-speed').addEventListener('input', e => ST.setFx({ speed: +e.target.value }));
$('#open-dlg').addEventListener('click', () => $('#dlg').showModal()); $('#close-dlg').addEventListener('click', () => $('#dlg').close());
$$('[role=tab][aria-controls]').forEach(b => b.addEventListener('click', () => $$('[role=tab][aria-controls]').forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.classList.toggle('ghost', !on); $('#' + x.getAttribute('aria-controls')).hidden = !on; })));
$('#form').addEventListener('submit', e => { e.preventDefault(); const s = $('#form-status'); s.hidden = false; s.textContent = 'Enviado (simulação) — olá, ' + ($('#f-nome').value || 'visitante') + '! O tema não alterou os dados do formulário.'; });
gallery(); bind();
})();
