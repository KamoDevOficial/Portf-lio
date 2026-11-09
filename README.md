# Portfólio — Pedro Kamoda

Portfólio pessoal em React + Vite.

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em /dist
```

## Editar o conteúdo

Todo o texto fica em `src/data.js`, em inglês (`en`) e português (`pt`): perfil, sobre, passos, stack, projetos, formação e experiência. O botão EN/PT da navbar troca o idioma; o link `?lang=pt` abre direto em português.

- **Pixel art:** os sprites são desenhados como grades de letras em `src/pixel/sprites.js` (cada letra é uma cor da paleta). Dá para criar novos e usar com `<Sprite name="..." />`.
- **Barras de atributo** do card "Player 1": edite `stats` em `src/data.js`.
- **Easter egg:** digite ↑ ↑ ↓ ↓ ← → ← → B A no site.

- **Projetos:** cada item aceita `image` (coloque o arquivo em `public/projects/`), `snippet`, `tags` e `color` (verde, amarelo, laranja, rosa, azul).
- **Experiência:** preencha o array `experience` com dados do LinkedIn. A seção aparece sozinha quando houver itens.
- **Foto:** troque `public/avatar.png`.

A atividade recente e a tabela de repositórios vêm da API pública do GitHub, no navegador. Se a API falhar, o site usa uma lista fixa ou esconde a tabela.

## Publicar

A pasta `dist` funciona em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages).
