// All site content lives here, in English (en) and Portuguese (pt).
// Todo o conteúdo do site fica aqui, em inglês (en) e português (pt).
// Source: GitHub profile README. LinkedIn blocks automated reads: fill "experience" by hand.

export const profile = {
  name: 'Pedro Kamoda',
  location: 'São Paulo, SP',
  avatar: '/avatar.png',
  email: 'pedrokamoda@gmail.com',
  github: 'pedrokamodaoficial',
  githubUrl: 'https://github.com/pedrokamodaoficial',
  linkedinUrl: 'https://www.linkedin.com/in/opedrokamoda/',
  available: true,
}

export const ui = {
  en: {
    nav: { about: 'About', projects: 'Projects', skills: 'Skills', sideQuest: 'Side quest', education: 'Education', contact: 'Contact', menu: 'Open menu', langLabel: 'Ler em português' },
    hero: {
      badge: 'Open to opportunities',
      titleA: 'I build full stack apps with',
      titleEm: 'Java',
      titleB: 'at the core.',
      lead: "I'm Pedro Kamoda, a full stack developer in São Paulo. Spring Boot on the back end, React on the front end, Docker in between. I study Computer Engineering, and I make 2D games for fun.",
      ctaPrimary: 'See projects',
      player: 'Player 1',
      class: 'Class',
      classValue: 'Full Stack Java Dev',
      base: 'Base',
      log: 'Quest log · GitHub',
    },
    about: {
      kicker: 'About me',
      title: 'Between computer engineering theory and code that ships.',
      paragraphs: [
        'I am a full stack developer with Java at the center: Spring Boot, MVC and Data on the back end, React on the front end, Docker and SQL or NoSQL databases underneath.',
        'I study Computer Engineering and treat every project as a lab, taking a concept from class and turning it into working code.',
        'I also have a degree in Journalism, which helps me write clear docs and explain technical decisions to people outside tech.',
      ],
      photoAlt: 'Photo of Pedro Kamoda',
    },
    process: {
      kicker: 'How I work',
      title: 'From problem to production, in three stages.',
      stage: 'Stage',
      steps: [
        { title: 'Map the domain', text: 'Before opening the IDE, I map entities, rules and use cases. Architecture comes after the problem.' },
        { title: 'Build both ends', text: 'A Spring Boot API with clean layers (hexagonal when it fits), and a React interface that consumes it.' },
        { title: 'Ship it', text: 'Docker containers, a configured database and a README that lets anyone run the project in minutes.' },
      ],
    },
    projects: { kicker: 'Projects', title: 'Things I have built.', all: 'Everything on GitHub' },
    skills: { kicker: 'Inventory', title: 'Gear I use every day.' },
    repos: { kicker: 'Live from GitHub', title: 'All repositories.', note: 'Updated on every visit.', name: 'Repository', lang: 'Language', updated: 'Updated', more: (n) => `Show all (${n})`, less: 'Show less' },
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
    contact: { kicker: 'Continue?', titleA: 'Got a role or a project?', titleEm: 'Press start.', email: 'Send an email', copied: 'Copied ✓' },
    footer: { made: 'Made with React, coffee and pixels' },
    konami: 'Cheat code unlocked!',
  },
  pt: {
    nav: { about: 'Sobre', projects: 'Projetos', skills: 'Skills', sideQuest: 'Side quest', education: 'Formação', contact: 'Contato', menu: 'Abrir menu', langLabel: 'Read in English' },
    hero: {
      badge: 'Aberto a oportunidades',
      titleA: 'Eu construo apps full stack com',
      titleEm: 'Java',
      titleB: 'no coração.',
      lead: 'Sou o Pedro Kamoda, desenvolvedor full stack em São Paulo. Spring Boot no back-end, React no front-end, Docker no meio. Estudo Engenharia de Computação e faço jogos 2D por diversão.',
      ctaPrimary: 'Ver projetos',
      player: 'Jogador 1',
      class: 'Classe',
      classValue: 'Dev Full Stack Java',
      base: 'Base',
      log: 'Diário de missões · GitHub',
    },
    about: {
      kicker: 'Sobre mim',
      title: 'Entre a teoria da engenharia e o código que vai pro ar.',
      paragraphs: [
        'Sou desenvolvedor full stack com Java no centro: Spring Boot, MVC e Data no back-end, React no front-end, Docker e bancos SQL ou NoSQL por baixo.',
        'Estudo Engenharia de Computação e uso cada projeto como laboratório: pego o conceito da aula e transformo em código funcionando.',
        'Também sou formado em Jornalismo, o que me ajuda a escrever documentação clara e a explicar decisões técnicas para quem não é da área.',
      ],
      photoAlt: 'Foto de Pedro Kamoda',
    },
    process: {
      kicker: 'Como eu trabalho',
      title: 'Do problema à produção, em três fases.',
      stage: 'Fase',
      steps: [
        { title: 'Mapeio o domínio', text: 'Antes de abrir a IDE, mapeio entidades, regras e casos de uso. A arquitetura vem depois do problema.' },
        { title: 'Construo as duas pontas', text: 'Uma API em Spring Boot com camadas bem separadas (hexagonal quando faz sentido) e uma interface em React que a consome.' },
        { title: 'Coloco no ar', text: 'Containers com Docker, banco configurado e um README que deixa qualquer pessoa rodar o projeto em minutos.' },
      ],
    },
    projects: { kicker: 'Projetos', title: 'Coisas que construí.', all: 'Tudo no GitHub' },
    skills: { kicker: 'Inventário', title: 'Equipamentos do dia a dia.' },
    repos: { kicker: 'Ao vivo do GitHub', title: 'Todos os repositórios.', note: 'Atualizado a cada visita.', name: 'Repositório', lang: 'Linguagem', updated: 'Atualizado', more: (n) => `Ver todos (${n})`, less: 'Mostrar menos' },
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
    contact: { kicker: 'Continuar?', titleA: 'Tem uma vaga ou um projeto?', titleEm: 'Aperte start.', email: 'Mandar e-mail', copied: 'Copiado ✓' },
    footer: { made: 'Feito com React, café e pixels' },
    konami: 'Código secreto desbloqueado!',
  },
}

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
