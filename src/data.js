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
    nav: { projects: 'Projects', process: 'Process', stack: 'Stack', about: 'About', contact: 'Get in touch', menu: 'Open menu', langLabel: 'Ler em português' },
    hero: {
      badge: 'Open to full stack roles',
      titleA: 'From the database to the screen,',
      titleB: 'code that ships.',
      lead: "I'm Pedro Kamoda, a full stack developer in São Paulo. I design APIs in Java and Spring Boot, build interfaces in React and put everything online with Docker.",
      ctaPrimary: 'See projects',
      ctaSecondary: 'Get in touch',
      pick: 'Pick a project and watch the build:',
      details: (name) => `See ${name} in detail`,
      building: 'building',
      running: 'running',
      replay: 'Run again',
    },
    projects: {
      title: 'Projects that show how I think.',
      text: 'Each repository is a lab: an architecture idea, a new language or a real problem, taken all the way to working code.',
      open: 'View on GitHub',
      next: 'Next project',
      all: 'All repositories on GitHub',
    },
    process: {
      title: 'From problem to production, in three steps.',
      text: 'Architecture comes after the problem, and a project is only done when anyone can run it.',
      step: 'Step',
      steps: [
        { title: 'Map the domain', text: 'Before opening the IDE, I map entities, rules and use cases. The architecture follows the problem, not the other way around.' },
        { title: 'Build both ends', text: 'A Spring Boot API with clean layers, hexagonal when it fits, and a React interface that consumes it.' },
        { title: 'Ship it', text: 'Docker containers, a configured database and a README that lets anyone run the project in minutes.' },
      ],
    },
    stack: {
      title: 'Tools I use every day.',
      text: 'Java at the center, with whatever the project needs around it to go from the database to the screen.',
      group: 'Area',
      tools: 'Tools',
      used: 'Used in',
      none: '—',
    },
    repos: {
      title: 'Every repository, live.',
      text: 'Loaded from the GitHub API on each visit. Filter by language.',
      name: 'Repository',
      lang: 'Language',
      updated: 'Updated',
      all: 'All',
      more: (n) => `Show all ${n}`,
      less: 'Show fewer',
      empty: 'No repositories in this language yet.',
    },
    about: {
      title: 'Between engineering theory and code that ships.',
      paragraphs: [
        'I am a full stack developer with Java at the center: Spring Boot, MVC and Data on the back end, React on the front end, Docker and SQL or NoSQL databases underneath.',
        'I study Computer Engineering and treat every project as a lab, taking a concept from class and turning it into working code. I also have a degree in Journalism, which helps me write clear docs and explain technical decisions to people outside tech.',
        'Off the clock I make 2D games: pixel art, game loops and small prototypes in GameMaker and Java.',
      ],
      hint: 'Move the cursor over the photo',
      facts: [
        ['Based in', 'São Paulo, SP'],
        ['Focus', 'Java, Spring Boot, React'],
        ['Side project', '2D games'],
      ],
      photoAlt: 'Photo of Pedro Kamoda',
    },
    education: { title: 'Education', experience: 'Experience' },
    contact: {
      title: 'Have a role or a project in mind?',
      text: 'I reply by email or on LinkedIn. You can also copy the address.',
      email: 'Send an email',
      copy: 'Copy email',
      copied: 'Email copied',
    },
    footer: { about: 'Full stack developer in São Paulo. Java, Spring Boot and React.', site: 'Site', contact: 'Contact', rights: 'Built with React and Vite' },
    konami: 'Cheat code unlocked!',
  },
  pt: {
    nav: { projects: 'Projetos', process: 'Processo', stack: 'Stack', about: 'Sobre', contact: 'Falar comigo', menu: 'Abrir menu', langLabel: 'Read in English' },
    hero: {
      badge: 'Aberto a vagas full stack',
      titleA: 'Do banco de dados à tela,',
      titleB: 'código que vai pro ar.',
      lead: 'Sou o Pedro Kamoda, desenvolvedor full stack em São Paulo. Projeto APIs em Java e Spring Boot, construo interfaces em React e coloco tudo no ar com Docker.',
      ctaPrimary: 'Ver projetos',
      ctaSecondary: 'Falar comigo',
      pick: 'Escolha um projeto e veja o build:',
      details: (name) => `Ver ${name} em detalhes`,
      building: 'construindo',
      running: 'rodando',
      replay: 'Rodar de novo',
    },
    projects: {
      title: 'Projetos que mostram como eu penso.',
      text: 'Cada repositório é um laboratório: uma ideia de arquitetura, uma linguagem nova ou um problema real, levado até o código funcionando.',
      open: 'Ver no GitHub',
      next: 'Próximo projeto',
      all: 'Todos os repositórios no GitHub',
    },
    process: {
      title: 'Do problema à produção, em três etapas.',
      text: 'A arquitetura vem depois do problema, e o projeto só termina quando qualquer pessoa consegue rodá-lo.',
      step: 'Etapa',
      steps: [
        { title: 'Mapeio o domínio', text: 'Antes de abrir a IDE, mapeio entidades, regras e casos de uso. A arquitetura segue o problema, não o contrário.' },
        { title: 'Construo as duas pontas', text: 'Uma API em Spring Boot com camadas bem separadas, hexagonal quando faz sentido, e uma interface em React que a consome.' },
        { title: 'Coloco no ar', text: 'Containers com Docker, banco configurado e um README que deixa qualquer pessoa rodar o projeto em minutos.' },
      ],
    },
    stack: {
      title: 'Ferramentas do dia a dia.',
      text: 'Java no centro, com o que o projeto precisar em volta para ir do banco de dados à tela.',
      group: 'Área',
      tools: 'Ferramentas',
      used: 'Onde aparece',
      none: '—',
    },
    repos: {
      title: 'Todos os repositórios, ao vivo.',
      text: 'Carregados da API do GitHub a cada visita. Filtre por linguagem.',
      name: 'Repositório',
      lang: 'Linguagem',
      updated: 'Atualizado',
      all: 'Todas',
      more: (n) => `Ver todos os ${n}`,
      less: 'Mostrar menos',
      empty: 'Ainda não há repositórios nessa linguagem.',
    },
    about: {
      title: 'Entre a teoria da engenharia e o código que vai pro ar.',
      paragraphs: [
        'Sou desenvolvedor full stack com Java no centro: Spring Boot, MVC e Data no back-end, React no front-end, Docker e bancos SQL ou NoSQL por baixo.',
        'Estudo Engenharia de Computação e uso cada projeto como laboratório: pego o conceito da aula e transformo em código funcionando. Também sou formado em Jornalismo, o que me ajuda a escrever documentação clara e a explicar decisões técnicas para quem não é da área.',
        'Fora do expediente, faço jogos 2D: pixel art, game loops e pequenos protótipos em GameMaker e Java.',
      ],
      hint: 'Passe o cursor sobre a foto',
      facts: [
        ['Base', 'São Paulo, SP'],
        ['Foco', 'Java, Spring Boot, React'],
        ['Projeto paralelo', 'Jogos 2D'],
      ],
      photoAlt: 'Foto de Pedro Kamoda',
    },
    education: { title: 'Formação', experience: 'Experiência' },
    contact: {
      title: 'Tem uma vaga ou um projeto em mente?',
      text: 'Respondo por e-mail ou pelo LinkedIn. Se preferir, copie o endereço.',
      email: 'Mandar e-mail',
      copy: 'Copiar e-mail',
      copied: 'E-mail copiado',
    },
    footer: { about: 'Desenvolvedor full stack em São Paulo. Java, Spring Boot e React.', site: 'Site', contact: 'Contato', rights: 'Feito com React e Vite' },
    konami: 'Código secreto desbloqueado!',
  },
}

export const stack = [
  { group: 'Back end', items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data', 'C# / .NET'], match: ['Java', 'Spring', '.NET'] },
  { group: 'Front end', items: ['React', 'JavaScript', 'Tailwind', 'HTML & CSS'], match: ['React', 'Tailwind'] },
  { group: { en: 'Data', pt: 'Dados' }, items: ['PostgreSQL', 'MySQL', 'SQL Server', 'NoSQL'], match: [] },
  { group: { en: 'Tools', pt: 'Ferramentas' }, items: ['Docker', 'Git', 'REST APIs', 'Python', 'JavaFX'], match: ['Python', 'JavaFX', 'Microservices'] },
]

// Each project can carry:
// build: the lines the build agent "runs" in the hero monitor ([tool, text]).
// demo:  what the monitor shows once the build is done. image projects show the screenshot instead.
export const projects = [
  {
    name: 'Hexagonal CRUD',
    repo: 'Crud-Hexagonal-JavaSpring',
    description: {
      en: 'Java and Spring CRUD built on hexagonal architecture: isolated domain, ports and adapters.',
      pt: 'CRUD em Java com Spring usando arquitetura hexagonal: domínio isolado, portas e adaptadores.',
    },
    tags: ['Java', 'Spring', 'Hexagonal'],
    snippet: 'interface ProductRepositoryPort',
    build: [
      ['read', 'domain/Product.java'],
      ['write', 'ports/ProductRepositoryPort.java'],
      ['write', 'adapters/in/ProductController.java'],
      ['write', 'adapters/out/ProductJpaAdapter.java'],
      ['test', 'domain tests passed'],
      ['run', 'mvn spring-boot:run'],
    ],
    demo: {
      cmd: 'curl localhost:8080/products/1',
      out: '{\n  "id": 1,\n  "name": "Keyboard",\n  "price": 249.90,\n  "stock": 12\n}',
    },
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
    build: [
      ['write', 'Api/Controllers/AuthController.cs'],
      ['config', 'JWT bearer authentication'],
      ['write', 'web/src/pages/Triage.jsx'],
      ['connect', 'Ian triage assistant'],
      ['run', 'dotnet run · npm run dev'],
    ],
  },
  {
    name: 'Products Microservice',
    repo: 'ProductsMicrosservice',
    description: { en: 'Product microservice in Java, my most recent project.', pt: 'Microsserviço de produtos em Java, meu projeto mais recente.' },
    tags: ['Java', 'Microservices'],
    snippet: '@RestController',
    build: [
      ['write', 'ProductController.java'],
      ['write', 'ProductService.java'],
      ['write', 'ProductRepository.java'],
      ['build', 'mvn package'],
      ['run', 'java -jar products.jar'],
    ],
    demo: {
      cmd: 'curl localhost:8080/products',
      out: '[\n  { "id": 1, "name": "Monitor", "price": 899.00 },\n  { "id": 2, "name": "Mouse", "price": 79.90 }\n]',
    },
  },
  {
    name: 'Design Patterns API',
    repo: 'Design-Patterns---Java-API',
    description: { en: 'Java and Spring API applying classic design patterns.', pt: 'API em Java com Spring aplicando design patterns clássicos.' },
    tags: ['Java', 'Spring', 'Patterns'],
    snippet: 'Strategy · Factory',
    build: [
      ['write', 'strategy/DiscountStrategy.java'],
      ['write', 'factory/PaymentFactory.java'],
      ['write', 'facade/OrderFacade.java'],
      ['run', 'mvn spring-boot:run'],
    ],
    demo: {
      cmd: 'curl -X POST localhost:8080/orders -d \'{"strategy":"pix"}\'',
      out: '{\n  "status": "CREATED",\n  "payment": "PixPayment",\n  "discount": "PixDiscountStrategy"\n}',
    },
  },
  {
    name: 'Finance Tracker',
    repo: 'ControleFincanceiro',
    description: { en: 'React landing page to log expenses and income, saved in LocalStorage.', pt: 'Landing page em React para registrar gastos e receitas, salvos no LocalStorage.' },
    tags: ['React', 'Tailwind'],
    image: '/projects/financeiro.png',
    build: [
      ['write', 'src/components/TransactionForm.jsx'],
      ['write', 'src/hooks/useLocalStorage.js'],
      ['style', 'tailwind.config.js'],
      ['run', 'npm run dev'],
    ],
  },
  {
    name: 'JARVIS',
    repo: 'JARVIS',
    description: { en: 'Python personal assistant prototype that arranges windows and apps across monitors.', pt: 'Protótipo de assistente pessoal em Python que organiza janelas e apps entre monitores.' },
    tags: ['Python', 'Automation'],
    snippet: 'def open_workspace():',
    build: [
      ['read', 'config/workspace.json'],
      ['write', 'windows.py'],
      ['write', 'assistant.py'],
      ['run', 'python assistant.py'],
    ],
    demo: {
      cmd: 'python assistant.py --workspace dev',
      out: '> monitor 1: IntelliJ IDEA\n> monitor 2: browser, docs\n> workspace "dev" ready',
    },
  },
  {
    name: 'Digital Bank',
    repo: 'Digital-Bank-',
    description: { en: 'Digital bank modeled with Java and object-oriented programming.', pt: 'Banco digital modelado com Java e programação orientada a objetos.' },
    tags: ['Java', 'OOP'],
    snippet: 'account.transfer(to, amount)',
    build: [
      ['write', 'Account.java'],
      ['write', 'CheckingAccount.java'],
      ['write', 'Bank.java'],
      ['run', 'java Main'],
    ],
    demo: {
      cmd: 'java Main',
      out: '=== Statement: checking ===\nholder:  Ana\nbalance: 1,250.00\ntransfer -> savings: 300.00 ok',
    },
  },
  {
    name: 'BMI Calculator',
    repo: 'Calculadora-IMC',
    description: { en: 'BMI calculator with a JavaFX desktop interface.', pt: 'Calculadora de IMC com interface desktop em JavaFX.' },
    tags: ['Java', 'JavaFX'],
    snippet: 'weight / (height * height)',
    build: [
      ['write', 'BmiController.java'],
      ['write', 'bmi-view.fxml'],
      ['run', 'mvn javafx:run'],
    ],
    demo: {
      cmd: 'BMI = weight / (height * height)',
      out: 'weight: 70 kg\nheight: 1.75 m\nBMI:    22.9  (normal range)',
    },
  },
]

export const education = [
  { title: { en: 'Computer Engineering', pt: 'Engenharia de Computação' }, place: { en: "Bachelor's", pt: 'Graduação' }, status: { en: 'In progress', pt: 'Em andamento' } },
  { title: { en: 'Journalism', pt: 'Jornalismo' }, place: { en: "Bachelor's", pt: 'Graduação' }, status: { en: 'Completed', pt: 'Concluído' } },
  { title: { en: 'Systems Development Technician', pt: 'Técnico em Desenvolvimento de Sistemas' }, place: 'SENAI', status: { en: 'Completed', pt: 'Concluído' } },
]

// Fill in from LinkedIn. The section only shows when this has items.
// Example: { role: { en: 'Java Developer', pt: 'Desenvolvedor Java' }, company: 'Company', period: '2025 — now', text: { en: '...', pt: '...' } }
export const experience = []
