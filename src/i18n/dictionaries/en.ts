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
    role: "Frontend Engineer / AI Full-Stack Engineer",
    location: "China",
    loading: "Loading",
    loadingSub: "SSR rendering",
    loadingBody: "Rendering on the server…",
  },
  hero: {
    greeting: "Hi, I'm",
    subtitle: "Frontend Engineer / AI Full-Stack Engineer",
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
        title: "Personal Blog",
        description:
          "A personal blog built early in my career to understand the full web application development workflow, and to keep recording and summarizing along the way. The frontend uses Vue 2 as the base framework, mostly with native JS and CSS. The backend uses Egg.js and MongoDB for CRUD operations, deployed on a cloud server with Docker.",
        tech: ["vue2", "js", "css", "eggjs", "mongoDB"],
        link: "http://139.186.159.237/blog",
      },
      {
        title: "welcome to web3",
        description:
          "During a career gap, a teammate invited me to start a venture: one backend, one frontend, one designer — a three-person team building a pixel-art Web3 product. The frontend uses Next.js, Tailwind CSS, Redux and related stack, with custom pixel-style UI components; PixiJS renders the land map; Unisat wallet API enables BTC interactions; wagmi reads and writes ETH smart contracts; deployed on Vercel.",
        tech: ["React", "Nextjs", "Pixijs", "unisat", "wagmi"],
        link: "https://w2w3-frontend-u771.vercel.app/",
      },
      {
        title: "go outing",
        description:
          "A small tip from a friend turned into a WeChat Mini Program for interactive outdoor parent-child scripts. Activity locations are determined by comparing real-world latitude/longitude with GPS positioning.",
        tech: ["uniapp", "eggjs", "mysql"],
        link: "https://github.com/orgs/go-outing/repositories",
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
