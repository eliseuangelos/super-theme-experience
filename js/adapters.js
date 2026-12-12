/*! SUPER THEME EXPERIENCE — adaptadores dos motores originais
 *  Criado e mantido por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/
 *  Os arquivos originais em vendor/ NÃO são modificados: aqui só se usa a API pública de cada projeto. */
(function (W) {
'use strict';
const ST = W.SuperTheme, D = document;
if (!ST) return;

/* ===== DAY & NIGHT EXPERIENCE (vendor/day-night-experience/component/day-night.{js,css}) =====
 * Modo "cinematic" original (Terra em Canvas). O tema é aplicado pelo callback `apply` do próprio motor,
 * exatamente no instante em que a Terra cobre a tela; o botão original fica visível enquanto Day/Night está ativo. */
const DN = {
  inst: null, slot: null, hold: false, p: null, ctx: null,
  ensure(start) {
    if (DN.p) return DN.p;
    return (DN.p = (async () => {
      ST.load.css(ST.paths.daynight + '.css');
      if (!W.DayNight) await ST.load.script(ST.paths.daynight + '.js');
      DN.slot = D.createElement('div'); DN.slot.id = 'st-dn-slot'; DN.slot.hidden = true; D.body.appendChild(DN.slot);
      DN.hold = true;                                     // o init do motor chama apply() uma vez: ignorar
      DN.inst = W.DayNight.init({ mode: 'cinematic', theme: start, persistence: false, respectSystem: false, attribute: 'data-dn-mode', target: DN.slot,
        apply: t => { if (!DN.hold && DN.ctx) DN.ctx.commit(t === 'dark' ? 'night' : 'day'); } });
      DN.hold = false;
      if (!ST.settings().anim.on) DN.inst.setAnimation(false);
      return DN.inst;
    })());
  },
  boot(t, ctx) { DN.ctx = ctx; return DN.ensure(t.mode === 'dark' ? 'dark' : 'light').then(() => { DN.slot.hidden = false; }); },
  enter(t, ctx) {
    DN.ctx = ctx; const want = t.mode === 'dark' ? 'dark' : 'light', opp = want === 'dark' ? 'light' : 'dark';
    return DN.ensure(opp).then(inst => {
      DN.slot.hidden = false;
      if (inst.get() === want) { DN.hold = true; inst.set(opp, { animate: false, persist: false }); DN.hold = false; }   // sincroniza sem animar para que a transição original ocorra
      return new Promise(res => {
        let tm; const done = () => { D.removeEventListener('daynight:change', done); clearTimeout(tm); if (ST.getCurrentTheme() !== t.id) ctx.commit(t.id); res(true); };
        D.addEventListener('daynight:change', done); tm = setTimeout(done, 9000);
        inst.set(want, { persist: false });
      });
    });
  },
  leave() { if (DN.slot) DN.slot.hidden = true; },
  setAnimations(on) { if (DN.inst) DN.inst.setAnimation(!!on); }
};

/* ===== ALIEN INVASION (vendor/alien-invasion/js/alien-theme.js) =====
 * Carregado sob demanda. Sequência, tempos e restauração são os do arquivo original; o gerenciador só chama
 * AlienTheme.activate()/deactivate()/cancel() e observa o evento `alien-theme-change` e o overlay do Shadow DOM. */
const AL = {
  p: null, host: null, ov: null,
  load(boot) {
    return AL.p || (AL.p = new Promise((res, rej) => {
      const cfg = W.AlienThemeConfig = Object.assign({ exclude: ['#st-root', '#st-dn-slot', '#st-fx'], position: 'bottom-left' }, W.AlienThemeConfig);
      try { localStorage.setItem((cfg.storageKey || 'alien-theme') + ':' + location.host, boot ? 'dark' : 'light'); } catch (e) {}   // alinha a persistência própria do motor com o gerenciador
      ST.load.script(ST.paths.alien).then(() => {
        AL.host = D.getElementById('alien-theme-root');
        if (!AL.host || !W.AlienTheme) return rej(new Error('Alien Invasion não inicializou.'));
        const sh = AL.host.shadowRoot; AL.ov = sh.getElementById('ov');
        const st = D.createElement('style'); st.textContent = ':host(:not([data-st-on])) #btn{display:none!important}'; sh.appendChild(st);   // botão original só aparece com o tema ativo
        const ui = D.getElementById('st-root'); if (ui) D.body.appendChild(ui);                                                              // seletor permanece acima da camada do Alien
        res();
      }, rej);
    }));
  },
  idle() {
    const ov = AL.ov; if (!ov || ov.hidden) return Promise.resolve();
    return new Promise(res => { const mo = new MutationObserver(() => { if (ov.hidden) { mo.disconnect(); res(); } }); mo.observe(ov, { attributes: true, attributeFilter: ['hidden'] }); });
  },
  boot() { return AL.load(true).then(() => AL.host.setAttribute('data-st-on', '')); },
  enter(t, ctx) {
    return AL.load(false).then(() => AL.idle()).then(() => {
      const AT = W.AlienTheme; AL.host.setAttribute('data-st-on', '');
      if (AT.isDark()) { ctx.commit('alien'); return true; }
      return new Promise(res => {
        let ok = false, mo;
        const fin = () => { mo.disconnect(); D.removeEventListener('alien-theme-change', onCh); if (!ok) AL.host.removeAttribute('data-st-on'); res(ok); };
        const onCh = e => { if (e.detail === 'dark') { ok = true; ctx.commit('alien'); if (AL.ov.hidden) setTimeout(fin, 500); } };   // `restore()` original aplica o tema escuro; aqui acompanhamos os tokens
        mo = new MutationObserver(() => { if (AL.ov.hidden) fin(); }); mo.observe(AL.ov, { attributes: true, attributeFilter: ['hidden'] });
        D.addEventListener('alien-theme-change', onCh);
        AT.activate();
      });
    });
  },
  leave() {
    if (!W.AlienTheme) return;
    return AL.idle().then(() => {
      if (!W.AlienTheme.isDark()) { AL.host.removeAttribute('data-st-on'); return; }
      return new Promise(res => {
        const onCh = e => { if (e.detail === 'light') { D.removeEventListener('alien-theme-change', onCh); AL.host.removeAttribute('data-st-on'); setTimeout(res, 480); } };
        D.addEventListener('alien-theme-change', onCh); W.AlienTheme.deactivate();
      });
    });
  },
  cancel() { if (AL.ov && !AL.ov.hidden && W.AlienTheme) { W.AlienTheme.cancel(); return AL.idle(); } }
};

ST.registerAdapter('daynight', DN);
ST.registerAdapter('alien', AL);
})(window);
