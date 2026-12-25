export const dictionary = {
  meta: {
    title: "Liu Peng · Portfolio",
    description:
      "Liu Peng's personal site: about, resume, and selected works. A modern minimalist portfolio built with Next.js SSR.",
  },
  nav: {
    label: "Page sections",
    toc: "Contents",
    items: [
      { id: "about", label: "About", index: "01" },
      { id: "resume", label: "Resume", index: "02" },
      { id: "works", label: "Works", index: "03" },
    ],
  },
  brand: {
    role: "Frontend / AI Full-Stack / AI Agent",
    location: "China",
    loading: "Loading",
    loadingSub: "SSR rendering",
    loadingBody: "Rendering on the server…",
  },
  hero: {
    greeting: "Hi, I'm",
    subtitle: "Frontend Engineer / AI Full-Stack Engineer / AI Agent Engineer",
    kicker: "01 / About",
  },
  about: {
    paragraphs: [
      "Graduated with a degree in Computer Science or a related field, with 10 years of Web development experience and a background in leading internet companies. Received the Tencent Open Source Collaboration Award for two consecutive years (2021 and 2022).",
      "Experienced in end-to-end full-stack development, covering frontend and backend engineering, database design, system architecture, and deployment. Capable of independently delivering projects from requirements analysis and technical design to implementation and production deployment. Experienced in building complex applications with modern web technologies, multi-language services, and modular architectures.",
      "Two-time startup founder with hands-on experience independently developing a Web3 project and a full-stack WeChat Mini Program. Experienced in building AI-powered applications, including integrating LLMs and developing AI Agents with Tool Calling to connect language models with business APIs, domain data, and specialized calculation engines. Also experienced in incorporating AI coding tools into daily development workflows to improve requirements analysis, technical design, implementation, debugging, and code review.",
    ],
    summary:
      "I love solving real problems with code. I'm good at balancing product experience with solid engineering, and I care about performance, maintainability, and long-term evolution. Currently focused on web full-stack development, I enjoy breaking complex flows into clear, iterable steps.",
    tagsLabel: "Tech tags",
    tags: [],
    skills: [
      {
        category: "Frontend Engineering",
        items: [
          "JavaScript / TypeScript",
          "React / Next.js",
          "Vue / Nuxt",
          "React Hooks and State Management",
          "Tailwind CSS",
          "Vite / Webpack",
          "Frontend Engineering and Build Optimization",
          "Component-Based Architecture and Design Systems",
          "Frontend Performance Optimization",
          "Large-Scale Web Application Architecture",
        ],
      },
      {
        category: "Backend Engineering",
        items: [
          "Node.js",
          "NestJS / Egg.js / Koa",
          "Go",
          "RESTful API Design",
          "MySQL / MongoDB",
          "Prisma ORM",
          "Redis",
          "Kafka",
          "Database Design and Performance Optimization",
          "Caching Strategies and Asynchronous Task Processing",
        ],
      },
      {
        category: "System Architecture & DevOps",
        items: [
          "Monorepo / Turborepo",
          "Docker / Docker Compose",
          "Nginx",
          "CI/CD",
          "Linux / Shell",
          "Tencent Cloud",
          "System Architecture and Service Integration",
          "Multi-language Application Development",
          "Git / GitHub",
        ],
      },
      {
        category: "AI Application & Agent Development",
        items: [
          "Large Language Models (LLMs)",
          "AI Agent Development",
          "Function Calling / Tool Calling",
          "Prompt Engineering",
          "LLM API Integration",
          "Business Tool Integration and Orchestration",
          "AI Agent and Backend Service Integration",
          "LLM Integration with Domain-Specific Data and Calculation Engines",
        ],
      },
      {
        category: "AI-Assisted Development",
        items: [
          "Claude Code",
          "Agentic Coding Workflows",
          "AI-Assisted Requirements Analysis and Technical Design",
          "AI-Assisted Coding, Refactoring, and Testing",
          "AI-Generated Code Review and Quality Assurance",
          "AI-Assisted Debugging and Complex Problem Solving",
          "Skills / MCP",
        ],
      },
    ],
  },
  resume: {
    kicker: "02 / Resume",
    title: "Resume",
    name: "Liu Peng.pdf",
    url: "/levy_en.pdf",
    tips: "Click to download resume",
  },
  works: {
    kicker: "03 / Works",
    title: "Selected Works",
    desc: "Keep learning. Compound skills over time.",
    viewProject: "View project",
    items: [
      {
        title: "buildmind",
        description:
          "An independent AI-powered full-stack project driven by my passion for game builds and character customization. Inspired by my interest in build optimization, I set out to create a build-planning and calculation platform for Nioh 3, independently handling the entire project from product concept and architecture design to frontend, backend development, and deployment. Built on a Turborepo-based Monorepo architecture, the frontend uses Next.js, TypeScript, and Tailwind CSS, while the backend is powered by NestJS, Prisma, and MySQL. Developed a standalone calculation engine in Go to handle equipment attributes, affixes, and multi-tier set bonuses. Integrated large language models and built an AI Agent using Tool Calling to connect game data, build management, and the underlying calculation engine. This enables natural-language-driven build queries, calculations, and analysis, allowing users to explore build configurations and make informed decisions through conversational interactions. Key features include game data importing, equipment management, build editing, stat calculations, AI Agent interactions, version comparison, and revision history with restore capabilities. This project represents an exploration of full-stack engineering, domain-specific calculation systems, and practical LLM-powered agent applications.",
        tech: [
          "AI Agent",
          "LLM / Tool Calling",
          "Next.js",
          "TypeScript",
          "NestJS",
          "Go",
          "MySQL",
          "Prisma",
          "Turborepo",
          "Docker",
        ],
        github: "https://github.com/lanniuniu/build-mind",
        link: "http://139.186.159.237/buildmind",
      },
      {
        title: "welcome to web3",
        description:
          "During a career break, I was invited by a former teammate to join a startup project. We formed a three-person team consisting of one backend developer, one frontend developer, and one designer to build a pixel-art Web3 experience. On the frontend, I used Next.js, Tailwind CSS, and Redux, while developing custom pixel-art UI components. PixiJS powered the interactive land map, Unisat Wallet API enabled Bitcoin interactions, and wagmi was used to interact with Ethereum smart contracts. The application was deployed on Vercel.",
        tech: ["React", "Next.js", "PixiJS", "Unisat", "wagmi"],
        github: "https://github.com/lanniuniu/w2w3-front",
        link: "https://w2w3-frontend-u771.vercel.app/",
      },
      {
        title: "go outing",
        description:
          "A small side project inspired by a friend's idea: a WeChat Mini Program for interactive outdoor family adventures and location-based storytelling. I implemented the core location-based experience by comparing GPS coordinates with predefined geographic locations to determine where each activity or story should take place.",
        tech: ["uni-app", "Egg.js", "MySQL"],
        github: "https://github.com/orgs/go-outing/repositories",
        link: "https://github.com/orgs/go-outing/repositories",
      },
      {
        title: "personal blog",
        description:
          "Built shortly after graduating from university as a way to explore the complete web application development lifecycle. It also became a place to document and reflect on what I learned throughout my career. The frontend was built with Vue 2, relying primarily on native JavaScript and CSS. The backend used Egg.js and MongoDB to implement blog content management and CRUD operations. The application was deployed on a cloud server using Docker.",
        tech: ["Vue 2", "JavaScript", "CSS", "Egg.js", "MongoDB"],
        github: "https://github.com/lanniuniu/pw_front",
        link: "http://139.186.159.237/blog",
      },
    ],
  },
  footer: {
    title: "Stay in touch",
    desc: "Open to collaboration, technical conversations, and role opportunities.",
    contacts: [
      {
        label: "Email",
        value: "spiritsliu@gmail.com",
        href: "mailto:spiritsliu@gmail.com",
      },
      {
        label: "GitHub",
        value: "https://github.com/lanniuniu",
        href: "https://github.com/lanniuniu",
      },
    ],
    copy: "Built with Next.js + SSR.",
  },
  language: {
    switchTo: "Switch language",
    current: "Current language",
  },
  identity: {
    name: "Liu Peng",
    email: "spiritsliu@gmail.com",
    github: "https://github.com/lanniuniu",
  },
};
