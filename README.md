# Portfólio — Pedro Kamoda

Portfólio pessoal em React + Vite.

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em /dist
```

## Visual e efeitos

Estúdio sóbrio e escuro: grafite frio, texto claro, filetes finos no lugar de cartões e um único verde (a folha do Spring) para o que está ao vivo ou pronto. Tipografia Geist e Geist Mono.

| Seção | Efeito | Onde fica |
| --- | --- | --- |
| Topo | **Agentic Build**: no monitor, um agente constrói o projeto escolhido e a tela vira o resultado rodando (print ou resposta da API) | `src/components/Hero.jsx` (roteiros em `build` e `demo` de cada projeto, `src/data.js`) |
| Repositórios e contato | **Particle Disintegration**: linhas filtradas e o e-mail copiado viram partículas | `src/effects/disintegrate.js` |
| Sobre | **Liquid Cursor Reveal**: o cursor revela a versão pixel art da foto | `src/effects/useLiquidReveal.js` |

Todos respeitam `prefers-reduced-motion`: com movimento reduzido, o site mostra a versão estática.

## Editar o conteúdo

Todo o texto fica em `src/data.js`, em inglês (`en`) e português (`pt`): perfil, sobre, passos, stack, projetos, formação e experiência. O botão EN/PT da navbar troca o idioma; o link `?lang=pt` abre direto em português.

- **Pixel art:** o avatar revelado na seção Sobre é o sprite `player` em `src/pixel/sprites.js` (grade de letras, cada letra é uma cor).
- **Agentic Build:** cada projeto em `src/data.js` tem `build` (linhas do log) e `demo` (comando e saída mostrados no fim). Projetos com `image` mostram o print.
- **Easter egg:** digite ↑ ↑ ↓ ↓ ← → ← → B A no site.

- **Projetos:** cada item aceita `image` (coloque o arquivo em `public/projects/`), `snippet`, `tags`, `build` e `demo`.
- **Experiência:** preencha o array `experience` com dados do LinkedIn. A seção aparece sozinha quando houver itens.
- **Foto:** troque `public/avatar.png`.

A atividade recente e a tabela de repositórios vêm da API pública do GitHub, no navegador. Se a API falhar, o site usa uma lista fixa ou esconde a tabela.

## Publicar

A pasta `dist` funciona em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages).
