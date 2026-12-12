# 🖌 SUPER THEME EXPERIENCE

**Original Experiences. Unlimited Themes. One Unified Platform.**

Central universal de temas visuais para interfaces web — 100 % HTML, CSS e JavaScript puro, sem backend e sem dependências em tempo de execução, pronta para o GitHub Pages.

> O **Super Theme Experience integra e expande dois projetos originais do mesmo autor** — [Day & Night Experience](https://github.com/eliseuangelos/day-night-experience) e [Alien Invasion](https://github.com/eliseuangelos/alien-invasion). Os dois motores originais rodam **byte a byte como foram escritos** (pasta `vendor/`); tudo o que é novo foi construído ao redor deles.
>
> Criado, desenvolvido e mantido por **Eliseu Fernandes Laurindo** — [eliseuangelos.github.io](https://eliseuangelos.github.io/)

## Os três pilares

| Pilar | O que é | Onde está |
|---|---|---|
| **Super Theme Selector** | Botão flutuante em forma de pincel que abre um painel com os temas por categoria, favoritos, teclado e mobile. | `js/ui.js` |
| **Theme Experience Engine** | Gerenciador central + adaptadores. Os 3 ambientes originais usam as próprias implementações; os 9 novos usam tokens de design e um motor de efeitos (Canvas 2D, CSS). | `js/super-theme.js`, `js/adapters.js`, `css/base.css` |
| **Super Theme Builder** | Gerencia, personaliza, combina (híbridos), salva, exporta e importa temas, com pré-visualização ao vivo na própria página. | `js/ui.js`, `js/export.js` |

## Executar localmente

```bash
git clone https://github.com/SEU-USUARIO/super-theme-experience.git
cd super-theme-experience
python3 -m http.server 8000        # qualquer servidor estático serve
# abra http://localhost:8000
```

Não há build nem instalação. (`node tests/e2e.js` e o `package.json` são só para os testes.)

## Os 12 temas

| | Tema | Categoria | Motor / efeito |
|---|---|---|---|
| ☀️ | **Day** | Clássicos | **Original** Day & Night (modo cinematográfico, Terra em Canvas) |
| 🌙 | **Night** | Clássicos | **Original** Day & Night (mesma transição) |
| 👽 | **Alien Invasion** | Futuristas | **Original** Alien Invasion (nave, abdução, sobrecarga, explosão) |
| 💻 | **Hacker** | Tecnológicos | Chuva de caracteres em Canvas, scanlines, digitação com cursor, pulsação neon |
| 🤖 | **Cyberpunk** | Tecnológicos | Glitch, letreiros neon, painéis HUD, linha de interferência |
| 🌅 | **Synthwave** | Futuristas | Sol retrô listrado, grade em perspectiva, estrelas, horizonte neon |
| ❄️ | **Nórdico** | Naturais | Gradientes ambientes suaves |
| 🌿 | **Botânico** | Naturais | Folhas flutuando (Canvas) e luz atravessando a floresta |
| ◻️ | **Minimalista** | Minimalistas | Monocromático, sem animações |
| ◐ | **Alto Contraste** | Acessibilidade | Preto/branco/amarelo, foco evidente, **nunca anima sozinho** |
| 🧛 | **Dracula** | Desenvolvimento | Paleta Dracula, tipografia de código |
| 🧊 | **Nord** | Desenvolvimento | Paleta Nord, leitura confortável |

Capturas em [`docs/screens/`](docs/screens). Todos os temas atingem contraste WCAG AA para texto, texto de botão e texto secundário (verificado nos testes).

## API para qualquer site

```html
<link rel="stylesheet" href="css/base.css">
<script src="js/super-theme.js"></script>   <!-- no <head>: aplica o tema salvo sem "flash" -->
<script src="js/adapters.js"></script>      <!-- só se usar Day / Night / Alien -->
<script>
  SuperTheme.setTheme("hacker");   // devolve uma Promise<boolean>
  SuperTheme.setTheme("alien");    // roda a invasão original; Esc cancela
  SuperTheme.setTheme("day");
  SuperTheme.getCurrentTheme();    // "day"
  SuperTheme.setAnimations(true);
  SuperTheme.reset();              // restaura as configurações originais
</script>
```

Também: `SuperTheme.list()`, `.visible()`, `.getTheme(id)`, `.setFx({intensity, speed, opacity, bright})`, `.cancel()`, `.on("change", fn)` (evento `supertheme:change`). Ids: `day night alien hacker minimal synthwave cyberpunk nordic botanic contrast dracula nord` (há apelidos como `minimalista` e `alto-contraste`).

Os componentes do site só precisam usar os tokens `--st-bg`, `--st-surface`, `--st-text`, `--st-primary`… (veja `css/base.css`).

## Super Theme Builder

Abra pelo botão **🛠** do painel ou pelo botão **Theme Builder** da página.

- **Temas** — ativar/desativar, definir padrão, favoritar, reordenar, renomear, excluir personalizados, restaurar as configurações originais.
- **Editor** — escolha um tema base e **combine** cores, tipografia, forma/sombras e efeito de temas diferentes (ex.: cores Dracula + tipografia Minimalista + chuva Hacker). Color picker + HEX, sliders (raio, borda, sombra, brilho neon, espaçamento, intensidade, velocidade, brilho e opacidade dos efeitos), seletor de fontes. Tudo aparece **ao vivo** na página. Há **validação**: contraste WCAG, e efeitos animados são bloqueados em paletas/temas que não admitem movimento. Os motores originais (Day, Night, Alien) **não são misturados** — só as cores deles podem ser reaproveitadas.
- **Exportar / Importar** — um tema, um personalizado, um conjunto ou toda a configuração, em **CSS, JS, JSON, HTML e ZIP**. O pacote exportado funciona fora da demonstração (`SuperTheme.setTheme(...)`). Se o conjunto incluir Day/Night/Alien, o ZIP leva `adapters.js` e os arquivos originais com suas licenças.

Persistência em `localStorage` (`super-theme-experience:v1`): tema atual, padrão, favoritos, ordem, nomes, temas ativos, híbridos e preferências de animação.

## Fidelidade aos originais

Os motores não foram recriados nem simplificados: `vendor/day-night-experience/` e `vendor/alien-invasion/` são cópias **idênticas** dos ZIPs originais (manifesto SHA-256 em `vendor/CHECKSUMS.sha256`, conferido nos testes), e o Super Theme só os controla pela API pública de cada projeto. Medição: a linha do tempo do motor original isolado e a do integrado coincidem (mesmas etapas; diferença máxima de 55 ms em 15,6 s no Alien; 20 ms em 2,9 s no Day & Night). Detalhes, referência técnica de cada original e limitações: [`docs/FIDELITY.md`](docs/FIDELITY.md).

## Estrutura

```
super-theme-experience/
├── index.html              # demonstração (uma interface, 12 identidades)
├── css/base.css            # componentes por tokens + efeitos CSS dos temas
├── js/
│   ├── super-theme.js      # registro dos temas, persistência, efeitos, gerenciador e API
│   ├── adapters.js         # adaptadores dos motores originais (só API pública)
│   ├── ui.js               # pincel, painel e Theme Builder (Shadow DOM)
│   ├── export.js           # CSS / JS / JSON / HTML / ZIP
│   └── demo.js             # comportamento da página de demonstração
├── vendor/                 # ORIGINAIS, sem alterações (+ CHECKSUMS.sha256)
│   ├── day-night-experience/
│   └── alien-invasion/
├── docs/                   # ARCHITECTURE, FIDELITY, TEST-RESULTS, capturas
├── tests/                  # e2e.js (Playwright) e fixture de fidelidade
├── .github/workflows/pages.yml
├── CREDITS.md  LICENSE  README.md
```

## Testes

```bash
npm install                 # só Playwright (+ sharp, opcional, para comparar quadros)
npx playwright install chromium
node tests/e2e.js all && node tests/e2e.js report   # gera docs/TEST-RESULTS.md
```

Cobrem: integridade dos originais, 12 temas, Alien (invasão completa, ESC, troca no meio da invasão, restauração, formulário e rolagem preservados), Day & Night, fidelidade (original × integrado), persistência, seletor por teclado, Builder, exportação/importação, mobile, `prefers-reduced-motion`, contraste e ausência de loops/canvas sobrando. Resultado: [`docs/TEST-RESULTS.md`](docs/TEST-RESULTS.md).

## Publicar no GitHub Pages

O workflow `.github/workflows/pages.yml` roda os testes e publica o site estático. Todos os caminhos são relativos (funciona em `usuario.github.io/super-theme-experience/`).

1. Crie o repositório `super-theme-experience` e envie os arquivos (`git init`, `git add .`, `git commit`, `git remote add origin …`, `git push -u origin main`).
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. Cada push em `main` testa e publica. Os dois repositórios originais não são tocados.

## Limitações conhecidas

- A duração da abdução do Alien depende do conteúdo da página (é assim no original).
- O botão global de animações desliga os efeitos dos temas novos e a cinematografia do Day & Night (pela API original). A invasão do Alien só obedece a `prefers-reduced-motion` do sistema (o original não tem outro interruptor); `Esc` cancela a qualquer momento.
- No tema Alien, o visual da página é aplicado pelo CSS global **original** (`!important`), por isso os componentes seguem a identidade do Alien Invasion, não os tokens.
- O Alien, uma vez carregado, fica na página (o original não tem `destroy`); fica oculto e inerte fora do tema Alien.
- A exportação lê os arquivos do projeto via `fetch`: use GitHub Pages ou um servidor estático (não `file://`). O HTML de arquivo único não embute os motores originais.
- Testado em Chromium (Playwright). Requer navegadores modernos (Shadow DOM, Web Animations, `color-mix()`).

## Créditos e licença

Veja [`CREDITS.md`](CREDITS.md). Os três projetos são do mesmo autor, **Eliseu Fernandes Laurindo** — [site oficial](https://eliseuangelos.github.io/) · [Day & Night Experience](https://github.com/eliseuangelos/day-night-experience) · [Alien Invasion](https://github.com/eliseuangelos/alien-invasion). Licença MIT (a mesma dos originais; veja `LICENSE`).
