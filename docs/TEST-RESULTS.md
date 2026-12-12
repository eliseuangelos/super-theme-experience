# Resultado dos testes

Gerado por `node tests/e2e.js` (Chromium via Playwright) em 2026-12-07.

## Verificações estáticas e acessibilidade (contraste)

| | Teste | Detalhe |
|---|---|---|
| ✅ | Originais em vendor/ conferem com o manifesto SHA-256 (51 arquivos) | 0 divergência(s) |
| ✅ | Cada arquivo de vendor/ é idêntico ao arquivo dentro do ZIP original enviado (51 comparados) | 0 diferença(s) |
| ✅ | Sintaxe válida: js/super-theme.js |  |
| ✅ | Sintaxe válida: js/adapters.js |  |
| ✅ | Sintaxe válida: js/export.js |  |
| ✅ | Sintaxe válida: js/ui.js |  |
| ✅ | Sintaxe válida: js/demo.js |  |
| ✅ | Nenhum arquivo original em vendor/ referencia o Super Theme (integração só por adaptadores) |  |
| ✅ | Contraste WCAG AA — day | texto 14.3 · botão 5.2 · secundário 6.0 · primária/fundo 4.8 |
| ✅ | Contraste WCAG AA — night | texto 15.4 · botão 8.2 · secundário 8.3 · primária/fundo 8.1 |
| ✅ | Contraste WCAG AA — alien | texto 17.1 · botão 8.6 · secundário 8.0 · primária/fundo 8.6 |
| ✅ | Contraste WCAG AA — hacker | texto 17.6 · botão 13.5 · secundário 8.0 · primária/fundo 15.2 |
| ✅ | Contraste WCAG AA — minimal | texto 18.9 · botão 18.9 · secundário 6.1 · primária/fundo 18.9 |
| ✅ | Contraste WCAG AA — synthwave | texto 15.9 · botão 5.2 · secundário 7.8 · primária/fundo 5.2 |
| ✅ | Contraste WCAG AA — cyberpunk | texto 16.9 · botão 15.4 · secundário 8.3 · primária/fundo 15.4 |
| ✅ | Contraste WCAG AA — nordic | texto 8.8 · botão 5.5 · secundário 5.9 · primária/fundo 4.8 |
| ✅ | Contraste WCAG AA — botanic | texto 12.5 · botão 7.5 · secundário 6.6 · primária/fundo 6.5 |
| ✅ | Contraste WCAG AA — contrast | texto 21.0 · botão 19.6 · secundário 18.4 · primária/fundo 19.6 |
| ✅ | Contraste WCAG AA — dracula | texto 13.4 · botão 5.9 · secundário 5.0 · primária/fundo 5.9 |
| ✅ | Contraste WCAG AA — nord | texto 10.8 · botão 6.2 · secundário 5.6 · primária/fundo 6.2 |

## Sistema de temas, seletor, Builder, persistência, exportação, mobile e movimento reduzido

| | Teste | Detalhe |
|---|---|---|
| ✅ | 12 temas registrados | day, night, alien, hacker, minimal, synthwave, cyberpunk, nordic, botanic, contrast, dracula, nord |
| ✅ | Tema inicial é o padrão (day) |  |
| ✅ | Tema hacker ativa (tokens, efeito e canvas) | fx=matrix canvas=1 |
| ✅ | Tema minimal ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Tema synthwave ativa (tokens, efeito e canvas) | fx=synth canvas=1 |
| ✅ | Tema cyberpunk ativa (tokens, efeito e canvas) | fx=glitch canvas=0 |
| ✅ | Tema nordic ativa (tokens, efeito e canvas) | fx=aurora canvas=0 |
| ✅ | Tema botanic ativa (tokens, efeito e canvas) | fx=leaves canvas=1 |
| ✅ | Tema contrast ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Tema dracula ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Tema nord ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Tema night ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Tema day ativa (tokens, efeito e canvas) | fx=none canvas=0 |
| ✅ | Sem erros de console durante a troca dos temas |  |
| ✅ | Um único loop rAF ativo no Hacker e nenhum após sair (recursos liberados) | Hacker: 34 quadros/0,7 s · Minimalista: 0 |
| ✅ | Nunca mais de um canvas de efeitos |  |
| ✅ | Persistência: tema, favoritos, temas ativos e nomes sobrevivem ao recarregamento | ["nord"] |
| ✅ | Pincel abre o painel pelo teclado e o foco vai ao tema ativo |  |
| ✅ | Painel organizado em 7 categorias | Clássicos · Tecnológicos · Futuristas · Naturais · Minimalistas · Desenvolvimento · Acessibilidade |
| ✅ | Setas + Enter trocam de tema | selecionado: dracula |
| ✅ | Esc fecha o painel |  |
| ✅ | Favoritar cria a seção Favoritos |  |
| ✅ | Botão de animações desliga o movimento |  |
| ✅ | Animações desligadas: Day & Night troca direto pela API original (setAnimation(false)) | 18 ms |
| ✅ | …e liga novamente |  |
| ✅ | Builder desativa um tema (some do seletor) |  |
| ✅ | Builder define o tema padrão |  |
| ✅ | Builder reordena temas |  |
| ✅ | Builder renomeia temas |  |
| ✅ | Pré-visualização ao vivo: cores do Dracula + tipografia Minimalista + efeito Hacker | {"bg":"#282A36","fx":"matrix","th":"__draft__","font":true} |
| ✅ | Color picker altera a cor ao vivo |  |
| ✅ | Campo HEX altera a cor ao vivo |  |
| ✅ | Slider de raio altera as bordas ao vivo |  |
| ✅ | Tema híbrido salvo e aplicado | custom-hibrido-teste-gwbu |
| ✅ | Validação: efeito animado + paleta Alto Contraste é bloqueado e avisado |  |
| ✅ | Híbrido persiste após recarregar |  |
| ✅ | Exportação gera CSS, JS, JSON, HTML e README | super-theme.css, super-theme.js, themes.json, demo.html, README.txt, _inline |
| ✅ | Download CSS gerado | super-theme.css · 11956 B |
| ✅ | Download JS gerado | super-theme.js · 21225 B |
| ✅ | Download JSON gerado | super-theme-themes.json · 2699 B |
| ✅ | Download HTML gerado | super-theme-demo.html · 33745 B |
| ✅ | ZIP íntegro (unzip -t) | super-theme-experience-export.zip |
| ✅ | Pacote exportado funciona fora da demonstração (SuperTheme.setTheme) | {"th":"nord","cur":"nord","n":3,"bg":"rgba(0, 0, 0, 0)"} |
| ✅ | Exportação: sem erros de console |  |
| ✅ | ZIP com motores originais inclui adapters.js, vendor/ e licenças MIT |  |
| ✅ | Importação de JSON restaura o tema personalizado |  |
| ✅ | Sem erros de console (builder, exportação, persistência) |  |
| ✅ | Restaurar configurações originais | {"c":"day","cu":0,"def":"day","fav":0} |
| ✅ | Mobile (390×844): painel cabe na tela, pincel visível, sem rolagem horizontal | {"l":4,"r":370,"t":148.328125,"b":756,"vw":390,"vh":844,"br":382.1867370605469,"ov":false} |
| ✅ | Mobile: toque seleciona o tema |  |
| ✅ | Mobile: sem erros de console |  |
| ✅ | prefers-reduced-motion: sem canvas, sem animações CSS | {"mo":"off","cv":0,"an":0} |
| ✅ | prefers-reduced-motion: Day/Night troca direto (sem cinematografia) | 36 ms |
| ✅ | Alto Contraste: nenhuma animação automática (mesmo com animações ligadas) |  |
| ✅ | Foco visível no pincel (contorno amarelo no Alto Contraste) |  |

## Alien Invasion integrado (invasão, cancelamento, restauração)

| | Teste | Detalhe |
|---|---|---|
| ✅ | Seletor continua acessível e acima da camada do Alien durante a invasão | {"top":true,"open":true} |
| ✅ | Invasão completa concluída pelo motor original | 23.5 s |
| ✅ | Alien: tema escuro original aplicado (data-alien-theme=dark) e tokens do tema | {"th":"alien","al":"dark","dark":true,"y":420,"anims":0,"bg":"rgb(0, 0, 0)"} |
| ✅ | Alien: animações do motor foram canceladas ao final (nenhuma presa) | 0 em execução |
| ✅ | Alien: posição de rolagem restaurada | antes 420 · depois 420 |
| ✅ | Alien: formulário preservado após a abdução | {"n":"Eliseu","m":"texto que deve sobreviver","c":true} |
| ✅ | Alien: persistência do motor restaura o tema escuro sem repetir a invasão |  |
| ✅ | Sair do Alien: motor devolve o tema original e o botão alienígena some | {"th":"hacker","al":"light","dark":false,"btn":"none"} |
| ✅ | Sair do Alien: formulário intacto |  |
| ✅ | Alien: sem erros de console |  |
| ✅ | Invasão em andamento (overlay visível) |  |
| ✅ | ESC cancela: página volta consistente ao tema anterior | {"th":"minimal","y":300} |
| ✅ | ESC: formulário e estado preservados |  |
| ✅ | Após cancelar, trocar de tema continua funcionando |  |
| ✅ | Escolher outro tema durante a invasão a cancela e aplica o novo | alien=false nord=true |
| ✅ | Cancelamentos: sem erros de console |  |
| ✅ | prefers-reduced-motion: Alien troca direto, sem a sequência cinematográfica | 614 ms |

## Fidelidade: motor original isolado × integrado

| | Teste | Detalhe |
|---|---|---|
| ✅ | Day & Night (raw): sem erros de console |  |
| ✅ | Day & Night (integrated): sem erros de console |  |
| ✅ | Day & Night: mesma sequência de etapas (4 marcos) |  |
| ✅ | Day & Night: tempos equivalentes (maior diferença ≤ 250 ms) | maior diferença 20 ms · duração total 2897 ms (original) × 2917 ms (integrado) |
| ✅ | Day & Night: quadro da Terra a 0,9 s equivalente (diferença média de pixel ≤ 12/255) | 1.10/255 |
| ✅ | Alien Invasion (raw): termina no tema escuro |  |
| ✅ | Alien Invasion (raw): sem erros de console |  |
| ✅ | Alien Invasion (integrated): termina no tema escuro |  |
| ✅ | Alien Invasion (integrated): sem erros de console |  |
| ✅ | Alien Invasion: mesma sequência de etapas (22 marcos) |  |
| ✅ | Alien Invasion: tempos equivalentes (maior diferença ≤ 400 ms) | maior diferença 55 ms · duração total 15640 ms (original) × 15686 ms (integrado) |
| ✅ | Alien Invasion: quadro "alerta" equivalente (diferença média ≤ 12/255) | 4.07/255 |
| ✅ | Alien Invasion: quadro "raio de abdução" equivalente (diferença média ≤ 12/255) | 7.21/255 |

**Total: 105 de 105 verificações aprovadas.**
