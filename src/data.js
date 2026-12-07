// All site content lives here, in English (en) and Portuguese (pt).
// Todo o conteúdo do site fica aqui, em inglês (en) e português (pt).
// Source: GitHub profile README. LinkedIn blocks automated reads: fill "experience" by hand.

export const profile = {
  name: 'Pedro Kamoda',
  location: 'São Paulo, SP',
  avatar: '/avatar.webp',
  email: 'pedrokamoda@gmail.com',
  github: 'pedrokamodaoficial',
  githubUrl: 'https://github.com/pedrokamodaoficial',
  linkedinUrl: 'https://www.linkedin.com/in/opedrokamoda/',
  available: true,
}

export const ui = {
  en: {
    nav: { about: 'About', process: 'Process', projects: 'Projects', skills: 'Skills', education: 'Education', contact: 'Contact', menu: 'Open menu', langLabel: 'Ler em português' },
    hero: {
      badge: 'Open to full stack roles',
      title: 'Full stack engineer building reliable systems in Java.',
      lead: "I'm Pedro Kamoda, based in São Paulo. I design Spring Boot APIs, build React interfaces and ship both in Docker. I study Computer Engineering and make 2D games on the side.",
      ctaPrimary: 'See projects',
      ctaSecondary: 'Get in touch',
      player: 'Player 1',
      class: 'Class',
      classValue: 'Full Stack Java Dev',
      base: 'Base',
      log: 'Recent activity on GitHub',
      hint: 'Move the cursor to open the debug layer',
      debug: 'debug view',
    },
    about: {
      kicker: 'About',
      title: 'Between engineering theory and code that ships.',
      paragraphs: [
        'I am a full stack developer with Java at the center: Spring Boot, MVC and Data on the back end, React on the front end, Docker and SQL or NoSQL databases underneath.',
        'I study Computer Engineering and treat every project as a lab, taking a concept from class and turning it into working code.',
        'I also have a degree in Journalism, which helps me write clear docs and explain technical decisions to people outside tech.',
      ],
      facts: [
        ['Focus', 'Java · Spring Boot · React'],
        ['Studying', 'Computer Engineering'],
        ['Also', 'B.A. in Journalism'],
      ],
      photoAlt: 'Photo of Pedro Kamoda',
    },
    process: {
      kicker: 'Process',
      title: 'From problem to production in three stages.',
      stage: 'Stage',
      run: 'Run the build again',
      running: 'Building',
      done: 'Build passed',
      console: 'build agent',
      steps: [
        { title: 'Map the domain', text: 'Before opening the IDE, I map entities, rules and use cases. Architecture comes after the problem.' },
        { title: 'Build both ends', text: 'A Spring Boot API with clean layers (hexagonal when it fits), and a React interface that consumes it.' },
        { title: 'Ship it', text: 'Docker containers, a configured database and a README that lets anyone run the project in minutes.' },
      ],
    },
    projects: {
      kicker: 'Projects',
      title: 'Choose a level.',
      all: 'All repositories on GitHub',
      open: 'Open repository',
      prev: 'Previous project',
      next: 'Next project',
      hint: 'Drag, scroll or use the arrow keys',
      of: 'of',
    },
    skills: {
      kicker: 'Inventory',
      title: 'Gear I use every day.',
      hint: 'Click an item to launch it, or drag and throw. Click a category to shake it loose.',
      reset: 'Tidy up',
    },
    repos: {
      kicker: 'Live from GitHub',
      title: 'Every repository.',
      note: 'Fetched from the GitHub API on each visit.',
      name: 'Repository',
      lang: 'Language',
      updated: 'Updated',
      all: 'All',
      more: (n) => `Show all ${n}`,
      less: 'Show fewer',
      empty: 'No repositories in this language yet.',
    },
    side: {
      kicker: 'Side quest',
      title: 'Off the clock, I make 2D games.',
      text: 'Pixel art, game loops and level design are my favorite hobby. I study GameMaker and build small prototypes in Java to understand how games work under the hood. One day I will ship my own.',
      main: 'Main quest',
      mainValue: 'Full stack Java developer',
      sideLabel: 'Side quest',
      sideValue: '2D game development',
      items: ['Pixel art', 'GameMaker', 'Game loops in Java', 'Rhythm game prototype'],
      repoLink: 'See the rhythm game prototype',
    },
    education: { kicker: 'Education', title: 'Code, engineering and good writing.', experience: 'Experience' },
    contact: { kicker: 'Continue?', titleA: 'Have a role or a project in mind?', titleB: 'Let’s talk.', email: 'Send an email', copy: 'Copy address', copied: 'Address copied' },
    footer: { made: 'Built with React and a lot of coffee' },
    konami: 'Cheat code unlocked!',
  },
  pt: {
    nav: { about: 'Sobre', process: 'Processo', projects: 'Projetos', skills: 'Skills', education: 'Formação', contact: 'Contato', menu: 'Abrir menu', langLabel: 'Read in English' },
    hero: {
      badge: 'Aberto a vagas full stack',
      title: 'Engenheiro full stack construindo sistemas confiáveis em Java.',
      lead: 'Sou o Pedro Kamoda, de São Paulo. Projeto APIs em Spring Boot, construo interfaces em React e coloco as duas no ar com Docker. Estudo Engenharia de Computação e faço jogos 2D nas horas vagas.',
      ctaPrimary: 'Ver projetos',
      ctaSecondary: 'Fale comigo',
      player: 'Jogador 1',
      class: 'Classe',
      classValue: 'Dev Full Stack Java',
      base: 'Base',
      log: 'Atividade recente no GitHub',
      hint: 'Mova o cursor para abrir a camada de debug',
      debug: 'modo debug',
    },
    about: {
      kicker: 'Sobre',
      title: 'Entre a teoria da engenharia e o código que vai pro ar.',
      paragraphs: [
        'Sou desenvolvedor full stack com Java no centro: Spring Boot, MVC e Data no back-end, React no front-end, Docker e bancos SQL ou NoSQL por baixo.',
        'Estudo Engenharia de Computação e uso cada projeto como laboratório: pego o conceito da aula e transformo em código funcionando.',
        'Também sou formado em Jornalismo, o que me ajuda a escrever documentação clara e a explicar decisões técnicas para quem não é da área.',
      ],
      facts: [
        ['Foco', 'Java · Spring Boot · React'],
        ['Estudando', 'Engenharia de Computação'],
        ['Também', 'Graduado em Jornalismo'],
      ],
      photoAlt: 'Foto de Pedro Kamoda',
    },
    process: {
      kicker: 'Processo',
      title: 'Do problema à produção, em três fases.',
      stage: 'Fase',
      run: 'Rodar o build de novo',
      running: 'Construindo',
      done: 'Build aprovado',
      console: 'agente de build',
      steps: [
        { title: 'Mapeio o domínio', text: 'Antes de abrir a IDE, mapeio entidades, regras e casos de uso. A arquitetura vem depois do problema.' },
        { title: 'Construo as duas pontas', text: 'Uma API em Spring Boot com camadas bem separadas (hexagonal quando faz sentido) e uma interface em React que a consome.' },
        { title: 'Coloco no ar', text: 'Containers com Docker, banco configurado e um README que deixa qualquer pessoa rodar o projeto em minutos.' },
      ],
    },
    projects: {
      kicker: 'Projetos',
      title: 'Escolha uma fase.',
      all: 'Todos os repositórios no GitHub',
      open: 'Abrir repositório',
      prev: 'Projeto anterior',
      next: 'Próximo projeto',
      hint: 'Arraste, role ou use as setas do teclado',
      of: 'de',
    },
    skills: {
      kicker: 'Inventário',
      title: 'Equipamentos do dia a dia.',
      hint: 'Clique num item para lançá-lo, ou arraste e arremesse. Clique numa categoria para sacudir os itens dela.',
      reset: 'Arrumar',
    },
    repos: {
      kicker: 'Ao vivo do GitHub',
      title: 'Todos os repositórios.',
      note: 'Carregados da API do GitHub a cada visita.',
      name: 'Repositório',
      lang: 'Linguagem',
      updated: 'Atualizado',
      all: 'Todas',
      more: (n) => `Ver todos os ${n}`,
      less: 'Mostrar menos',
      empty: 'Ainda não há repositórios nessa linguagem.',
    },
    side: {
      kicker: 'Side quest',
      title: 'Fora do expediente, eu faço jogos 2D.',
      text: 'Pixel art, game loops e level design são meu hobby favorito. Estudo GameMaker e crio pequenos protótipos em Java para entender como os jogos funcionam por dentro. Um dia vou lançar o meu.',
      main: 'Missão principal',
      mainValue: 'Desenvolvedor full stack Java',
      sideLabel: 'Missão secundária',
      sideValue: 'Desenvolvimento de jogos 2D',
      items: ['Pixel art', 'GameMaker', 'Game loops em Java', 'Protótipo de jogo de ritmo'],
      repoLink: 'Ver o protótipo de jogo de ritmo',
    },
    education: { kicker: 'Formação', title: 'Código, engenharia e boa escrita.', experience: 'Experiência' },
    contact: { kicker: 'Continuar?', titleA: 'Tem uma vaga ou um projeto em mente?', titleB: 'Vamos conversar.', email: 'Mandar e-mail', copy: 'Copiar endereço', copied: 'Endereço copiado' },
    footer: { made: 'Feito com React e muito café' },
    konami: 'Código secreto desbloqueado!',
  },
}

// Script for the "agentic build" console in the Process section.
// stage: which of the three steps the line belongs to. node: which piece of the diagram it adds.
export const buildScript = [
  { stage: 0, tool: 'read', text: 'docs/requirements.md', node: null },
  { stage: 0, tool: 'model', text: 'Product · Order · Customer', node: 'domain' },
  { stage: 0, tool: 'plan', text: '6 use cases, 3 ports', node: 'ports' },
  { stage: 1, tool: 'write', text: 'domain/ProductService.java', node: null },
  { stage: 1, tool: 'write', text: 'in/ProductController.java', node: 'rest' },
  { stage: 1, tool: 'write', text: 'out/ProductRepository.java', node: 'jpa' },
  { stage: 1, tool: 'write', text: 'web/src/ProductList.jsx', node: 'ui' },
  { stage: 1, tool: 'test', text: '42 passed, 0 failed', node: null, ok: true },
  { stage: 2, tool: 'run', text: 'docker compose up -d', node: 'db' },
  { stage: 2, tool: 'write', text: 'README.md', node: null },
  { stage: 2, tool: 'ship', text: 'api:8080 · web:5173 healthy', node: 'container', ok: true },
]

// Player card stats (0–10). Self-assessment: adjust freely.
export const stats = [
  { label: 'Java', value: 8, color: 'orange' },
  { label: 'Spring', value: 7, color: 'green' },
  { label: 'React', value: 6, color: 'blue' },
  { label: 'Docker', value: 6, color: 'pink' },
]

export const stack = [
  { group: 'Back end', sprite: 'coffee', items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data', 'C# / .NET'] },
  { group: 'Front end', sprite: 'cursor', items: ['React', 'JavaScript', 'Tailwind', 'HTML & CSS'] },
  { group: { en: 'Data', pt: 'Dados' }, sprite: 'floppy', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'NoSQL'] },
  { group: { en: 'Tools', pt: 'Ferramentas' }, sprite: 'chip', items: ['Docker', 'Git', 'REST APIs', 'Python', 'JavaFX'] },
]

// color: orange | pink | blue | green | yellow | purple
export const projects = [
  {
    name: 'Hexagonal CRUD',
    repo: 'Crud-Hexagonal-JavaSpring',
    description: {
      en: 'Java and Spring CRUD built on hexagonal architecture: isolated domain, ports and adapters.',
      pt: 'CRUD em Java com Spring usando arquitetura hexagonal: domínio isolado, portas e adaptadores.',
    },
    tags: ['Java', 'Spring', 'Hexagonal'],
    sprite: 'coffee',
    snippet: 'interface ProductRepositoryPort',
    color: 'orange',
    featured: true,
  },
  {
    name: 'Lab19',
    repo: 'Lab19',
    description: {
      en: 'My SENAI capstone. Full web app with login, a .NET REST API and Ian, an AI that runs virtual patient triage.',
      pt: 'TCC do SENAI. Aplicação web com login, API REST em .NET e o Ian, uma IA para triagem virtual de pacientes.',
    },
    tags: ['React', '.NET', 'JWT', 'AI'],
    image: '/projects/lab19.png',
    imageFit: 'contain',
    color: 'yellow',
    featured: true,
  },
  {
    name: 'Products Microservice',
    repo: 'ProductsMicrosservice',
    description: { en: 'Product microservice in Java, my most recent project.', pt: 'Microsserviço de produtos em Java, meu projeto mais recente.' },
    tags: ['Java', 'Microservices'],
    sprite: 'chip',
    snippet: '@RestController',
    color: 'blue',
  },
  {
    name: 'Design Patterns API',
    repo: 'Design-Patterns---Java-API',
    description: { en: 'Java and Spring API applying classic design patterns.', pt: 'API em Java com Spring aplicando design patterns clássicos.' },
    tags: ['Java', 'Spring', 'Patterns'],
    sprite: 'hammer',
    snippet: 'Strategy · Factory',
    color: 'pink',
  },
  {
    name: 'Finance Tracker',
    repo: 'ControleFincanceiro',
    description: { en: 'React landing page to log expenses and income, saved in LocalStorage.', pt: 'Landing page em React para registrar gastos e receitas, salvos no LocalStorage.' },
    tags: ['React', 'Tailwind'],
    image: '/projects/financeiro.png',
    color: 'green',
  },
  {
    name: 'JARVIS',
    repo: 'JARVIS',
    description: { en: 'Python personal assistant prototype that arranges windows and apps across monitors.', pt: 'Protótipo de assistente pessoal em Python que organiza janelas e apps entre monitores.' },
    tags: ['Python', 'Automation'],
    sprite: 'cursor',
    snippet: 'def open_workspace():',
    color: 'purple',
  },
  {
    name: 'Digital Bank',
    repo: 'Digital-Bank-',
    description: { en: 'Digital bank modeled with Java and object-oriented programming.', pt: 'Banco digital modelado com Java e programação orientada a objetos.' },
    tags: ['Java', 'OOP'],
    sprite: 'coin',
    snippet: 'account.transfer(to, amount)',
    color: 'yellow',
  },
  {
    name: 'BMI Calculator',
    repo: 'Calculadora-IMC',
    description: { en: 'BMI calculator with a JavaFX desktop interface.', pt: 'Calculadora de IMC com interface desktop em JavaFX.' },
    tags: ['Java', 'JavaFX'],
    sprite: 'heart',
    snippet: 'weight / (height * height)',
    color: 'pink',
  },
]

export const education = [
  { title: { en: 'Computer Engineering', pt: 'Engenharia de Computação' }, place: { en: "Bachelor's", pt: 'Graduação' }, status: { en: 'In progress', pt: 'Em andamento' } },
  { title: { en: 'Journalism', pt: 'Jornalismo' }, place: { en: "Bachelor's", pt: 'Graduação' } },
  { title: { en: 'Systems Development Technician', pt: 'Técnico em Desenvolvimento de Sistemas' }, place: 'SENAI', status: { en: 'Completed', pt: 'Concluído' } },
]

// Fill in from LinkedIn. The section only shows when this has items.
// Example: { role: { en: 'Java Developer', pt: 'Desenvolvedor Java' }, company: 'Company', period: '2025 — now', text: { en: '...', pt: '...' } }
export const experience = []
