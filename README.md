# Portfólio — Pedro Kamoda

Portfólio pessoal em React + Vite.

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em /dist
```

## Efeitos interativos

| Seção | Efeito | Onde fica |
| --- | --- | --- |
| Hero | **Liquid Cursor Reveal**: o cursor abre uma "camada de debug" com bordas líquidas pixeladas | `src/effects/useLiquidReveal.js` |
| Processo | **Agentic Build**: um agente executa as três fases, com log ao vivo e o diagrama da arquitetura se montando | `src/components/Process.jsx` (roteiro em `buildScript`, `src/data.js`) |
| Projetos | **Cylinder Carousel**: seleção de fase em um cilindro 3D (arrastar, setas do teclado, trackpad) | `src/components/Projects.jsx` |
| Inventário | **Object Click Momentum**: as skills são objetos com física (clique, arraste e arremesse) | `src/components/Inventory.jsx` |
| Repositórios e contato | **Particle Disintegration**: linhas filtradas e o e-mail copiado viram partículas | `src/effects/disintegrate.js` |

Todos respeitam `prefers-reduced-motion`: com movimento reduzido, o site mostra a versão estática.

## Editar o conteúdo

Todo o texto fica em `src/data.js`, em inglês (`en`) e português (`pt`): perfil, sobre, passos, stack, projetos, formação e experiência. O botão EN/PT da navbar troca o idioma; o link `?lang=pt` abre direto em português.

- **Pixel art:** os sprites são desenhados como grades de letras em `src/pixel/sprites.js` (cada letra é uma cor da paleta). Dá para criar novos e usar com `<Sprite name="..." />`.
- **Agentic Build:** edite as linhas de `buildScript` em `src/data.js`.
- **Barras de atributo** do card "Player 1": edite `stats` em `src/data.js`.
- **Easter egg:** digite ↑ ↑ ↓ ↓ ← → ← → B A no site.

- **Projetos:** cada item aceita `image` (coloque o arquivo em `public/projects/`), `snippet`, `tags` e `color` (verde, amarelo, laranja, rosa, azul).
- **Experiência:** preencha o array `experience` com dados do LinkedIn. A seção aparece sozinha quando houver itens.
- **Foto:** troque `public/avatar.webp`.

A atividade recente e a tabela de repositórios vêm da API pública do GitHub, no navegador. Se a API falhar, o site usa uma lista fixa ou esconde a tabela.

## Publicar

A pasta `dist` funciona em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages).
