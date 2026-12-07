# Portfólio — Pedro Kamoda

Portfólio pessoal em React + Vite.

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em /dist
```

## Visual e efeitos

Escuro e tipográfico: um campo de caracteres de código ao fundo, o nome em tamanho gigante, cartões com marcas de canto e a marca "kamoda" em matriz de pontos no rodapé. Tipografia Archivo e JetBrains Mono.

| Seção | Efeito | Onde fica |
| --- | --- | --- |
| Página inteira | **Campo ASCII**: caracteres de código descem devagar ao fundo e acendem em verde perto do cursor | `src/effects/AsciiField.jsx` |
| Como eu trabalho | **Agentic Build**: um agente constrói o projeto escolhido e a tela vira o resultado rodando (print ou resposta da API) | `src/components/BuildConsole.jsx` (roteiros em `build` e `demo` de cada projeto, `src/data.js`) |
| Topo | **Retrato cibernético**: a foto do LinkedIn tem o fundo azul removido no navegador e ganha uma versão ciborgue (bordas neon, circuitos, olho óptico). O cursor revela essa versão em líquido (**Liquid Cursor Reveal**), uma faixa de varredura passa pelo rosto e um capacete em wireframe gira por cima | `src/effects/CyberPortrait.jsx`, `src/effects/useLiquidReveal.js` |
| Topo, ao rolar | O retrato recua para dentro de um quadro, o nome se abre para os lados e faixas com a stack passam por trás | `src/components/Hero.jsx` |
| Repositórios e contato | **Particle Disintegration**: linhas filtradas e o e-mail copiado viram partículas | `src/effects/disintegrate.js` |
| Rodapé | **Marca em pontos**: os pontos de "kamoda" fogem do cursor e voltam ao lugar | `src/effects/DotWordmark.jsx` |

Todos respeitam `prefers-reduced-motion`: com movimento reduzido, o site mostra a versão estática.

## Editar o conteúdo

Todo o texto fica em `src/data.js`, em inglês (`en`) e português (`pt`): perfil, sobre, etapas, habilidades, projetos e formação. O botão de idioma no topo troca a língua; o link `?lang=pt` abre direto em português.

- **Habilidades:** o array `skills` lista nome e ícone (arquivos em `public/icons/`, do Devicon, licença MIT).
- **Projetos:** cada item aceita `image` (coloque o arquivo em `public/projects/`), `snippet`, `tags`, `build` e `demo`. A data mostrada é o último push do repositório.
- **Fotos:** o topo usa `public/portrait.jpg` (foto do LinkedIn) e a seção Sobre usa `public/avatar.png` (foto do GitHub). O recorte do topo espera fundo azul liso; o quadrado usado (`CROP`), o círculo original (`CIRCLE`) e as posições dos olhos (`EYE_L`, `EYE_R`) ficam em `CyberPortrait.jsx`.
- **Easter egg:** digite ↑ ↑ ↓ ↓ ← → ← → B A no site.

A atividade recente e a tabela de repositórios vêm da API pública do GitHub, no navegador. Se a API falhar, o site usa uma lista fixa ou esconde a tabela.

## Publicar

A pasta `dist` funciona em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages).
