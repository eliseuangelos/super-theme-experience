# Arquitetura

```
                       ┌────────────────────────── página ───────────────────────────┐
                       │  index.html (demonstração)  ·  qualquer site (exportação)    │
                       └───────┬──────────────────────────────┬──────────────────────┘
                               │ tokens --st-*                │ API SuperTheme.*
          ┌────────────────────▼───────────┐     ┌────────────▼───────────────────────────┐
          │ css/base.css                   │     │ js/super-theme.js  (Theme Engine)       │
          │ componentes só com tokens +    │◄────│ registro · estado · persistência ·      │
          │ efeitos CSS por tema           │     │ fila/cancelamento · motor de efeitos    │
          └────────────────────────────────┘     └───────┬───────────────────┬─────────────┘
                                                         │ contrato          │ eventos
                          ┌──────────────────────────────▼───┐   ┌───────────▼─────────────┐
                          │ js/adapters.js                    │   │ js/ui.js (Shadow DOM)   │
                          │  daynight ─► DayNight.init/set    │   │ pincel · painel ·       │
                          │  alien    ─► AlienTheme.*         │   │ Theme Builder           │
                          └────────┬───────────────┬─────────┘   └───────────┬─────────────┘
                                   │ API pública   │ API pública             │ js/export.js
                 ┌─────────────────▼───┐   ┌───────▼──────────────┐    CSS · JS · JSON · HTML · ZIP
                 │ vendor/day-night-…/ │   │ vendor/alien-inva…/  │
                 │ (ORIGINAL, intacto) │   │ (ORIGINAL, intacto)  │
                 └─────────────────────┘   └──────────────────────┘
```

## Módulos

| Arquivo | Responsabilidade |
|---|---|
| `js/super-theme.js` | Registro dos 12 temas, tokens → CSS, estado e persistência, fila de trocas (`setTheme`), motor de efeitos (Canvas 2D + `requestAnimationFrame`), validação (contraste WCAG, movimento), API pública, eventos. **Sem UI.** É também o runtime dos pacotes exportados. |
| `js/adapters.js` | Contrato entre o gerenciador e os dois motores originais. Carrega-os **sob demanda**. |
| `js/ui.js` | Seletor em pincel e Theme Builder. Renderizado em **Shadow DOM** para não sofrer os estilos dos temas (inclusive o CSS global `!important` do Alien). |
| `js/export.js` | Gera CSS/JS/JSON/HTML/ZIP e baixa. Reaproveita `vendor/day-night-experience/tools/zip.js`. |
| `css/base.css` | Componentes (botões, cards, formulários, tabelas, modal…) que só usam `var(--st-*)`; efeitos CSS por tema, ativados por `html[data-st-fx=…]`. |

## Modelo de tema

```js
{ id, name, cat, icon, desc,
  fx: 'none' | 'matrix' | 'synth' | 'leaves' | 'glitch' | 'aurora',
  engine?: 'daynight' | 'alien',  mode?: 'light' | 'dark',   // só nos 3 originais
  noMotion?: true,                                           // Alto Contraste
  t: { bg, surface, surface2, text, muted, primary, secondary, accent, border, onPrimary,   // cores
       font, mono, headLs,                                                                  // tipografia
       radius, borderW, shadow, glow, space } }                                              // forma
```

O tema ativo vira uma regra `html[data-st-theme="id"]{--st-…}` (`css(theme)`), que também é o que a exportação usa. **Híbridos** são temas comuns cujos grupos (cores, tipografia, forma, efeito) vieram de temas diferentes; ficam em `settings.custom`.

## Contrato dos adaptadores

```js
registerAdapter(name, { boot?(theme, ctx), enter(theme, ctx) → Promise<boolean>, leave?(next, ctx) → Promise, cancel?() , setAnimations?(on) })
```

`ctx.commit(id)` aplica os tokens do tema. O gerenciador **nunca** aplica sozinho um tema de motor original: quem decide o instante é o próprio motor.

- **Day / Night** — `DayNight.init({ mode: 'cinematic', apply })`. O callback `apply` original é chamado **no meio da animação** (a Terra cobre a tela); é nesse instante que `ctx.commit('night'|'day')` roda. `set()` só anima se o estado interno do motor for diferente; por isso, ao entrar vindo de outro tema, o adaptador sincroniza o motor com `set(oposto, { animate: false })` (opção documentada do original) antes de pedir a animação.
- **Alien Invasion** — `AlienTheme.activate()`; o adaptador escuta `alien-theme-change` (o tema escuro é aplicado pela `restore()` original) e observa `#ov[hidden]` no Shadow DOM aberto do original para saber quando a sequência terminou ou foi cancelada. `leave()` usa `AlienTheme.deactivate()`; `cancel()` usa `AlienTheme.cancel()` (o mesmo caminho do `Esc`).

### Fila de trocas
`setTheme()` coalesce chamadas: só a última pendente roda, e uma troca em andamento é **cancelada** via `adapter.cancel()` (invasão em curso). Mudar de tema durante a invasão cancela-a, restaura a página e aplica o novo tema.

## Motor de efeitos

Um único `<canvas id="st-fx">` (fixo, `z-index:-1`) e um único loop `requestAnimationFrame` por vez. Trocar de tema, desligar animações ou `prefers-reduced-motion` cancela o loop, remove o `resize` listener e remove o canvas (`width = 0`). Efeitos CSS (scanlines, glitch, aurora, raios de luz) são atributos em `<html>` (`data-st-fx`, `data-st-motion`) — com `data-st-motion=off` todas as `animation` são desativadas. Dia/Noite/Alien não usam este motor.

## Persistência

`localStorage["super-theme-experience:v1"]`:

```json
{ "current": "hacker", "def": "day", "start": false, "enabled": {"cyberpunk": false},
  "fav": ["nord"], "order": [], "names": {"nord": "Nord Escuro"}, "custom": { "custom-…": { /* tema */ } },
  "anim": { "on": true, "intensity": .7, "speed": 1, "opacity": .55, "bright": 1 } }
```

Os motores originais mantêm a própria persistência (Alien: `alien-theme:<host>`); o adaptador a alinha com o estado do gerenciador antes de carregar o original, para que recarregar a página no tema Alien restaure o escuro **sem repetir a invasão** (comportamento original).

## Eventos
`supertheme:change` (`{id, prev, theme}`), `supertheme:update` (configurações alteradas) · dos originais: `alien-theme-change`, `daynight:change`.

## Acessibilidade e desempenho
Pincel com `aria-expanded`; painel com `role=dialog`, setas/Home/End/Esc, região `aria-live`; foco visível herdado do tema; contraste AA em todos os temas; Alto Contraste sem movimento; `prefers-reduced-motion` respeitado em tudo (inclusive nos originais, pela lógica deles). Day/Night e Alien só são baixados quando necessários; um único loop de animação; nenhuma dependência.
