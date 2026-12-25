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
      "Full-time undergraduate in a computer-related major from a national key university, with 10 years of web development experience and big-tech background. Recipient of the Tencent Open Source Collaboration Award in 2021 and 2022.",
      "End-to-end full-stack development capability with hands-on experience. Two entrepreneurship journeys: an independently built Web3 project and a full-stack WeChat Mini Program project.",
    ],
    summary:
      "I love solving real problems with code. I'm good at balancing product experience with solid engineering, and I care about performance, maintainability, and long-term evolution. Currently focused on web full-stack development, I enjoy breaking complex flows into clear, iterable steps.",
    tagsLabel: "Tech tags",
    tags: [],
    skills: [
      {
        category: "Frontend",
        items: [
          "JavaScript/TypeScript",
          "React ecosystem",
          "Vue ecosystem",
          "Next.js",
          "Tailwind CSS",
          "Vite",
          "Frontend engineering",
        ],
      },
      {
        category: "Backend",
        items: [
          "Node.js",
          "NestJS",
          "Egg.js",
          "MySQL",
          "MongoDB",
          "Prisma",
          "Redis",
          "Kafka",
        ],
      },
      {
        category: "Other skills",
        items: [
          "Claude Code",
          "AI coding & solution review",
          "CI/CD",
          "Docker",
          "Nginx",
          "Tencent Cloud",
        ],
      },
    ],
  },
  resume: {
    kicker: "02 / Resume",
    title: "Resume",
    name: "Liu Peng.pdf",
    url: "/resume-en.pdf",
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
          "An independent full-stack project born out of personal interest. I've always been fascinated by game builds and character customization, which inspired me to create a build-planning and calculation platform for Nioh 3. I independently handled the entire project, from product concept and architecture design to frontend, backend development, and deployment. Built a Monorepo architecture with Turborepo, using Next.js, TypeScript, and Tailwind CSS on the frontend, NestJS, Prisma, and MySQL for backend services, and Go for a standalone calculation engine. The engine handles equipment attributes, affixes, and multi-tier set bonuses. Key features include game data importing, equipment management, build editing, stat calculations, version comparison, and revision history with restore capabilities. This project also marks my journey from senior frontend development toward full-stack engineering and system architecture.",
        tech: [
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
