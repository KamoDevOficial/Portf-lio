// All site content lives here, in English (en) and Portuguese (pt).
// Todo o conteúdo do site fica aqui, em inglês (en) e português (pt).
// Source: GitHub profile README. LinkedIn blocks automated reads: fill "experience" by hand.

export const profile = {
  name: 'Pedro Kamoda',
  location: 'São Paulo, SP',
  avatar: '/avatar.png',
  portrait: '/portrait.jpg', // hero photo (LinkedIn); crop and eye points live in CyberPortrait.jsx
  email: 'pedrokamoda@gmail.com',
  github: 'pedrokamodaoficial',
  githubUrl: 'https://github.com/pedrokamodaoficial',
  linkedinUrl: 'https://www.linkedin.com/in/opedrokamoda/',
  available: true,
}

export const ui = {
  en: {
    loading: 'Loading',
    nav: {
      menu: 'Menu',
      close: 'Close',
      items: [
        ['Home', '#top'],
        ['About', '#about'],
        ['Process', '#process'],
        ['Skills', '#skills'],
        ['Projects', '#projects'],
        ['Contact', '#contact'],
      ],
      social: 'Social',
      langLabel: 'Ler em português',
    },
    hero: {
      role: 'Full Stack Java Developer',
      line: 'Spring Boot APIs, React interfaces and Docker, from the database to the screen. Based in São Paulo.',
      ctaPrimary: 'See projects',
      scroll: 'Scroll to the about section',
      available: 'Open to full stack roles',
      hint: 'Move the cursor over the face',
    },
    about: {
      title: 'About me',
      leadA: "I'm Pedro Kamoda, a ",
      leadB: 'full stack developer',
      leadC: ' with Java at the center: Spring Boot, React, Docker and SQL databases.',
      paragraphs: [
        'I study Computer Engineering and treat every project as a lab, taking a concept from class and turning it into working code.',
        'I also have a degree in Journalism, which helps me write clear docs and explain technical decisions to people outside tech. Off the clock, I make 2D games.',
      ],
      photoAlt: 'Photo of Pedro Kamoda',
      education: 'Education',
    },
    process: {
      title: 'How I work',
      steps: [
        { title: 'Map the domain', text: 'Before opening the IDE, I map entities, rules and use cases. The architecture follows the problem.' },
        { title: 'Build both ends', text: 'A Spring Boot API with clean layers, hexagonal when it fits, and a React interface that consumes it.' },
        { title: 'Ship it', text: 'Docker containers, a configured database and a README that lets anyone run the project in minutes.' },
      ],
      step: 'Step',
      console: 'Watch a project being built',
      building: 'building',
      running: 'running',
      replay: 'Run again',
    },
    skills: { title: 'Skills' },
    projects: { title: 'Projects', open: 'Open on GitHub', updated: 'Updated' },
    repos: {
      title: 'Every repository',
      text: 'Live from the GitHub API. Filter by language.',
      name: 'Repository',
      lang: 'Language',
      updated: 'Updated',
      all: 'All',
      more: (n) => `Show all ${n}`,
      less: 'Show fewer',
      empty: 'No repositories in this language yet.',
    },
    contact: {
      title: 'Get in touch',
      text: 'Send me an email and I will reply as soon as I can.',
      copy: 'Copy email',
      copied: 'Copied',
      nav: 'Navigation',
      social: 'Social',
    },
    konami: 'Cheat code unlocked!',
  },
  pt: {
    loading: 'Carregando',
    nav: {
      menu: 'Menu',
      close: 'Fechar',
      items: [
        ['Início', '#top'],
        ['Sobre', '#about'],
        ['Processo', '#process'],
        ['Habilidades', '#skills'],
        ['Projetos', '#projects'],
        ['Contato', '#contact'],
      ],
      social: 'Redes sociais',
      langLabel: 'Read in English',
    },
    hero: {
      role: 'Desenvolvedor Full Stack Java',
      line: 'APIs em Spring Boot, interfaces em React e Docker, do banco de dados à tela. Em São Paulo.',
      ctaPrimary: 'Ver projetos',
      scroll: 'Rolar até a seção sobre',
      available: 'Aberto a vagas full stack',
      hint: 'Passe o cursor sobre o rosto',
    },
    about: {
      title: 'Sobre mim',
      leadA: 'Sou Pedro Kamoda, ',
      leadB: 'desenvolvedor full stack',
      leadC: ' com Java no centro: Spring Boot, React, Docker e bancos SQL.',
      paragraphs: [
        'Estudo Engenharia de Computação e uso cada projeto como laboratório: pego o conceito da aula e transformo em código funcionando.',
        'Também sou formado em Jornalismo, o que me ajuda a escrever documentação clara e a explicar decisões técnicas para quem não é da área. Fora do expediente, faço jogos 2D.',
      ],
      photoAlt: 'Foto de Pedro Kamoda',
      education: 'Formação',
    },
    process: {
      title: 'Como eu trabalho',
      steps: [
        { title: 'Mapeio o domínio', text: 'Antes de abrir a IDE, mapeio entidades, regras e casos de uso. A arquitetura segue o problema.' },
        { title: 'Construo as duas pontas', text: 'Uma API em Spring Boot com camadas bem separadas, hexagonal quando faz sentido, e uma interface em React que a consome.' },
        { title: 'Coloco no ar', text: 'Containers com Docker, banco configurado e um README que deixa qualquer pessoa rodar o projeto em minutos.' },
      ],
      step: 'Etapa',
      console: 'Veja um projeto sendo construído',
      building: 'construindo',
      running: 'rodando',
      replay: 'Rodar de novo',
    },
    skills: { title: 'Habilidades' },
    projects: { title: 'Projetos', open: 'Abrir no GitHub', updated: 'Atualizado' },
    repos: {
      title: 'Todos os repositórios',
      text: 'Ao vivo da API do GitHub. Filtre por linguagem.',
      name: 'Repositório',
      lang: 'Linguagem',
      updated: 'Atualizado',
      all: 'Todas',
      more: (n) => `Ver todos os ${n}`,
      less: 'Mostrar menos',
      empty: 'Ainda não há repositórios nessa linguagem.',
    },
    contact: {
      title: 'Entre em contato',
      text: 'Me mande um e-mail e respondo assim que puder.',
      copy: 'Copiar e-mail',
      copied: 'Copiado',
      nav: 'Navegação',
      social: 'Redes sociais',
    },
    konami: 'Código secreto desbloqueado!',
  },
}

// Skills grid: name and icon file in public/icons (Devicon, MIT).
export const skills = [
  ['Java', 'java'],
  ['Spring Boot', 'spring'],
  ['C#', 'csharp'],
  ['.NET', 'dot-net'],
  ['React', 'react'],
  ['JavaScript', 'javascript'],
  ['Tailwind', 'tailwindcss'],
  ['HTML', 'html5'],
  ['CSS', 'css3'],
  ['PostgreSQL', 'postgresql'],
  ['MySQL', 'mysql'],
  ['SQL Server', 'microsoftsqlserver'],
  ['Docker', 'docker'],
  ['Git', 'git'],
  ['GitHub', 'github'],
  ['Python', 'python'],
]

// Icons for project tags that have one.
export const tagIcon = { Java: 'java', Spring: 'spring', React: 'react', '.NET': 'dot-net', Python: 'python', Tailwind: 'tailwindcss', JavaFX: 'java' }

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
