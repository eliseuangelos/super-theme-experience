# Créditos

## Autoria

**SUPER THEME EXPERIENCE** foi criado, desenvolvido e mantido por **Eliseu Fernandes Laurindo**, autor original dos dois projetos que ele integra e expande:

| Projeto | Autor | Repositório |
|---|---|---|
| Day & Night Experience (v1.3.0) | Eliseu Fernandes Laurindo | https://github.com/eliseuangelos/day-night-experience |
| Alien Invasion (v1.0.0) | Eliseu Fernandes Laurindo | https://github.com/eliseuangelos/alien-invasion |
| Super Theme Experience | Eliseu Fernandes Laurindo | este repositório |

Site oficial: https://eliseuangelos.github.io/

Nenhuma parte da autoria é atribuída a terceiros.

## Como os projetos originais estão presentes

- `vendor/day-night-experience/` e `vendor/alien-invasion/` contêm **todos os arquivos** dos ZIPs originais (`day-night-experience-main.zip`, `alien-invasion-main.zip`), **sem nenhuma alteração** — inclusive `LICENSE`, `README.md`, avisos de autoria e cabeçalhos dos arquivos (`/*! DAY & NIGHT EXPERIENCE … Desenvolvimento: Eliseu Fernandes Laurindo */` e `/*! ALIEN INVASION … Desenvolvido por Eliseu Fernandes Laurindo */`).
- `vendor/CHECKSUMS.sha256` registra o SHA-256 de cada arquivo; `node tests/e2e.js static` confere cada um contra o manifesto (e, quando os ZIPs estão disponíveis, contra os próprios ZIPs).
- O código novo (`js/`, `css/`, `index.html`) apenas **chama a API pública** dos originais e observa seus eventos; veja `docs/FIDELITY.md`.

## Licenças verificadas

| Componente | Licença | Titular / ano |
|---|---|---|
| Day & Night Experience (`vendor/day-night-experience/LICENSE`) | MIT | Copyright (c) 2026 Eliseu Fernandes Laurindo |
| Alien Invasion (`vendor/alien-invasion/LICENSE`) | MIT | Copyright (c) 2026 Eliseu Fernandes Laurindo |
| Super Theme Experience (`LICENSE`) | MIT — mesmos termos e titular dos originais | Copyright (c) 2026 Eliseu Fernandes Laurindo |

O arquivo `LICENSE` da raiz é a mesma licença MIT dos dois projetos originais, escolhida por coerência com eles (o conjunto reúne código MIT do mesmo autor). Como o autor é o titular dos direitos, ele pode trocá-la; nesse caso, mantenha os `LICENSE` de `vendor/`, que continuam valendo para os arquivos originais.

## Dependências

- **Tempo de execução:** nenhuma. Sem frameworks, CDNs, fontes externas ou rastreadores (as fontes são pilhas do sistema).
- **Apenas desenvolvimento/testes (não distribuídas):** [Playwright](https://playwright.dev/) e, opcionalmente, [sharp](https://sharp.pixelplumbing.com/) para comparar quadros. Ambas são distribuídas por seus autores sob licença Apache-2.0; confira os arquivos de licença nos pacotes instalados antes de redistribuí-las.
- O gravador de ZIP usado na exportação é o próprio `vendor/day-night-experience/tools/zip.js` (original, MIT).

## Paletas Dracula e Nord

Os temas Dracula e Nord seguem os valores de cor indicados para o projeto (fundo, superfície, texto e cores de destaque das paletas de código aberto homônimas, draculatheme.com e nordtheme.com). São apenas valores de cor: nenhum código ou arquivo desses projetos foi copiado. Tons auxiliares (como o texto secundário) foram ajustados para atingir contraste WCAG AA.
