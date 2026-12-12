# Fidelidade aos projetos originais

Regra do projeto: **a preservação das implementações originais tem prioridade sobre qualquer refatoração**. Este documento registra (1) como cada original funciona, (2) como foram integrados sem alteração e (3) as evidências medidas.

## 1. Referência técnica — Day & Night Experience (v1.3.0, MIT)

Arquivos usados: `component/day-night.js` (build único: núcleo + motor da Terra + nuvens) e `component/day-night.css`. O restante do repositório (construtor, gerador, exemplos, docs) está preservado em `vendor/day-night-experience/`.

| Item | Como funciona no original |
|---|---|
| Inicialização | `DayNight.init(opções)` devolve uma instância (uma por escopo; reinicializar sem `destroy()` devolve a existente) |
| Modos | `button` (troca direta) e `cinematic` (Terra em Canvas 2D num palco `.dn-stage` fixo, tela cheia, `z-index: 2147483000`) |
| Durações | `slow` 4200 ms · `normal` 2800 ms · `fast` 1600 ms · ou ms |
| Troca de tema | `set(t)` → `DN.fx.play(t, ms, commit, fim)`: o **commit** (aplicação do tema) ocorre no meio da animação, escondido pelo palco; ao fim dispara `daynight:change` |
| Relógio | `requestAnimationFrame` acumulando tempo por quadro com teto de 50 ms (pausa com a aba oculta); `prewarm` em tempo ocioso |
| API da instância | `get, set, toggle, saved, clear, setSpeed, setAnimation, button, config, destroy` |
| Opções | `mode, speed, rotation, clouds, button{size,position,offset}, themes{light,dark}, attribute, persistence, storageKey, respectSystem, target, root, theme, apply, onChange` |
| Movimento reduzido | `prefers-reduced-motion` ⇒ troca direta, sem palco |
| Encerramento | `destroy()` cancela a animação, remove o botão e os listeners |

## 2. Referência técnica — Alien Invasion (v1.0.0, MIT)

Arquivo usado: `js/alien-theme.js` (build único gerado de `src/`). Lê `window.AlienThemeConfig` **uma vez**, no carregamento.

| Etapa (código-fonte `src/08-alien-animation.js`) | Duração / comportamento padrão |
|---|---|
| 1 · Alerta | `alertTime` = 1600 ms; glitch com “SINAL EXTRATERRESTRE DETECTADO” |
| 2 · Chegada da nave | animação de 1400 ms (`cubic-bezier(.2,.8,.2,1)`), espera 1500 ms |
| 3 · Raio de abdução | partículas (`particles/2`), espera 900 ms; fundo escurece |
| 4 · Abdução | `sweep()` percorre a página de cima para baixo com rolagem automática; cada elemento é animado com Web Animations (`fill: both`) — **nada é removido do DOM**; duração depende do conteúdo |
| 5 · Sobrecarga | `overloadTime` = 1300 ms + 3 mensagens extras (`ENERGIA CRÍTICA`, `SISTEMA INSTÁVEL`, `FALHA NO NÚCLEO`) |
| 6 · Explosão | `explosionTime` = 1000 ms: vibração, núcleo cresce, clarão, ~72 partículas |
| 7 · Restauração | `restore()`: aplica `data-alien-theme="dark"`, restaura a rolagem, “materializa” os elementos (800 ms + atraso escalonado) e libera o estado abduzido |
| Cancelamento | `Esc` (listener em captura) ou `AlienTheme.cancel()`: interrompe as esperas; `cleanup()` (em `finally`) cancela todas as animações, limpa o overlay e restaura a rolagem |
| Volta ao claro / movimento reduzido | `fadeTo()` (clarão curto) |
| Isolamento | botão e overlay num **Shadow DOM aberto** (`#alien-theme-root`, `z-index: 2147483647`) |
| API | `AlienTheme.activate/deactivate/toggle/cancel/isDark`; evento `alien-theme-change` (`detail: "dark" \| "light"`) |
| Tema escuro | regras globais `html[data-alien-theme=dark] …` com `!important`, variáveis `--alien-*`; `exclude` protege seletores |
| Persistência | `localStorage["alien-theme:<host>"]` |

## 3. Método de integração

1. **Nenhum byte dos originais foi alterado.** `vendor/` = ZIPs enviados; `vendor/CHECKSUMS.sha256` (51 arquivos) é conferido pelos testes, inclusive contra os ZIPs. Nenhum arquivo de `vendor/` menciona o Super Theme.
2. **Só API pública e observação.** Os adaptadores (`js/adapters.js`) chamam `DayNight.init/set/setAnimation` e `AlienTheme.activate/deactivate/cancel/isDark`, e observam `daynight:change`, `alien-theme-change` e o atributo `hidden` do `#ov` no Shadow DOM aberto do Alien.
3. **Conflitos resolvidos na camada de integração:**

| Conflito | Solução (sem tocar nos originais) |
|---|---|
| Dois botões flutuantes no mesmo canto | Pincel à direita; botão original do Alien em `bottom-left` (opção `position` do original), botão do Day/Night dentro de um slot `#st-dn-slot` |
| `data-theme` do Day/Night vs. tokens do Super Theme | `attribute: 'data-dn-mode'` + callback `apply` do próprio motor (o tema é aplicado no instante em que o motor decide) |
| CSS global `!important` do Alien vs. UI do seletor | UI em **Shadow DOM** + `exclude: ['#st-root','#st-dn-slot','#st-fx']` (opção do original; também impede a abdução desses elementos) |
| Ordem de empilhamento (ambos `z-index` máximo) | O host da UI é reinserido após o host do Alien: o pincel fica **acima** da invasão e continua clicável (testado) |
| Dupla persistência | Day/Night: `persistence: false` (o gerenciador persiste). Alien: o adaptador alinha a chave original `alien-theme:<host>` antes de carregá-lo |
| Botão do Alien visível fora do tema | Regra `:host(:not([data-st-on])) #btn{display:none}` injetada no Shadow DOM aberto (camada visual; código original intacto) |
| Peso / recursos | Carregamento sob demanda; um único loop `requestAnimationFrame` do Super Theme por vez |

## 4. Evidências (Chromium, 900 × 600, mesma página nos dois modos)

Método (`tests/e2e.js fidelity`, página `tests/fixture.html`): o **motor original isolado** (carregado direto, sem gerenciador nem adaptadores) e o **motor integrado** (via `SuperTheme.setTheme`) rodam sobre HTML/CSS idênticos. Um gravador registra, com `performance.now()`, cada marco observável: classes do overlay, mensagens, raio, tema aplicado, palco e fim.

### Day & Night (Day → Night)

| Marco | Original (ms) | Integrado (ms) | Δ |
|---|---|---|---|
| Palco da Terra entra | 0 | 0 | 0 |
| Tema aplicado (commit no meio da animação) | 1817 | 1820 | 3 |
| `daynight:change` + palco sai | 2897 | 2917 | 20 |

Quadro da Terra a 0,9 s: diferença média de pixel **1,10 / 255**.

### Alien Invasion (Day → Alien, 15,6 s)

| Marco | Original (ms) | Integrado (ms) | Δ |
|---|---|---|---|
| Início + alerta + “SINAL EXTRATERRESTRE DETECTADO” | 0 | 0 | 0 |
| Fim do alerta | 1603 | 1615 | 12 |
| Fundo escuro + raio de abdução ligado | 3104 | 3116 | 12 |
| Sobrecarga (“SOBRECARGA”), raio desliga | 7628 | 7639 | 11 |
| “ENERGIA CRÍTICA” | 8928 | 8945 | 17 |
| “SISTEMA INSTÁVEL” | 9837 | 9860 | 23 |
| “FALHA NO NÚCLEO” | 10738 | 10761 | 23 |
| Última “SOBRECARGA” | 11338 | 11362 | 24 |
| Explosão / fim da escuridão | 12642 | 12674 | 32 |
| `alien-theme-change: dark` (restauração) | 13423 | 13478 | 55 |
| Fim (overlay oculto, animações canceladas) | 15640 | 15686 | 46 |

As **mesmas 22 etapas, na mesma ordem**; maior diferença 55 ms (jitter de temporizadores). Quadros comparados: alerta 4,07 / 255 · raio de abdução 7,21 / 255. Capturas lado a lado em [`docs/fidelity/`](fidelity) (`*-original-*` × `*-integrado-*`).

### Comportamentos verificados no sistema integrado (`docs/TEST-RESULTS.md`)
Invasão completa (23,5 s numa página real) · formulário e rolagem preservados · animações do motor todas canceladas ao fim · `Esc` cancela e restaura · escolher outro tema durante a invasão cancela e troca · sair do Alien devolve o tema original · recarregar no Alien restaura o escuro sem nova invasão · `prefers-reduced-motion` usa o caminho curto original · seletor clicável durante a invasão · Day/Night: troca cinematográfica nos dois sentidos, `animation:false` e movimento reduzido.

## 5. Diferenças e limitações documentadas

- **Registro visual:** foram feitas capturas em dois instantes por efeito e linhas do tempo medidas; **não foram gravados vídeos**.
- **Sem execução do original “em sua própria página demo”:** a comparação usa uma página de fixture idêntica nos dois modos, o que isola a variável (a presença do gerenciador) e evita que diferenças de conteúdo alterem a duração da abdução.
- A abdução do Alien depende do conteúdo da página (como no original).
- O interruptor global de animações atua no Day & Night (via `setAnimation(false)`, original) e nos temas novos; no Alien só vale o `prefers-reduced-motion` do sistema (o original não oferece outro modo) — `Esc` cancela sempre.
- Os componentes da demonstração, no tema Alien, são estilizados pelo CSS global **original** do Alien (comportamento intencional para preservar a identidade); por isso o Builder só reaproveita as **cores** do Alien em híbridos, nunca o motor.
- O Alien não tem `destroy()`; depois de carregado, permanece na página (oculto e inerte fora do tema).
- Testes em Chromium; Firefox e Safari não foram exercitados aqui.
