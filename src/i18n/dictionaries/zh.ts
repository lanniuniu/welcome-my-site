export const dictionary = {
  meta: {
    title: "刘鹏 · 个人展示",
    description:
      "刘鹏的个人展示网站：个人简介、简历与作品展示。基于 Next.js SSR 构建的现代简约风格站点。",
  },
  nav: {
    label: "页面目录",
    toc: "目录",
    items: [
      { id: "about", label: "个人简介", index: "01" },
      { id: "resume", label: "简历", index: "02" },
      { id: "works", label: "作品展示", index: "03" },
    ],
  },
  brand: {
    role: "前端 / AI全栈 / AI Agent",
    location: "中国",
    loading: "加载中",
    loadingSub: "SSR 渲染",
    loadingBody: "正在服务端渲染页面…",
  },
  hero: {
    greeting: "你好，我是",
    subtitle: "前端开发 / AI全栈开发 / AI Agent开发",
    kicker: "01 / About",
  },
  about: {
    paragraphs: [
      "计算机相关专业重点本科毕业，拥有 10 年 Web 研发经验，具备大型互联网企业工作经历及两次创业实践，曾连续两年（2021、2022）获得腾讯开源协同奖。",
      "具备端到端全栈开发能力与复杂系统工程实践经验，技术领域覆盖前端、后端、数据库、Go 服务开发及工程架构，能够独立完成从产品构思、需求分析、技术选型、系统设计到前后端研发与部署交付的完整流程。具备 Monorepo、多语言服务协作、独立计算引擎及复杂业务领域建模实践经验。",
      "拥有两次创业经历，曾独立开发 Web3 项目及全栈微信小程序项目。持续探索大模型在实际业务中的应用，具备基于 LLM 和 Tool Calling 构建 AI Agent 的实践经验，能够将大模型与业务 API、领域数据及专业计算引擎集成。同时将 Claude Code 等 AI 工具融入日常研发流程，提升需求分析、技术方案设计、编码实现与问题排查效率，并具备 AI 生成代码的审查与质量把控能力。",
    ],
    summary:
      "热爱用代码解决真实问题。擅长在产品体验与工程实现之间找到平衡，关注性能、可维护性与长期演进。目前专注 Web 全栈开发，喜欢把复杂流程拆成清晰、可迭代的小步骤。",
    tagsLabel: "技术标签",
    tags: [],
    skills: [
      {
        category: "前端开发",
        items: [
          "JavaScript / TypeScript",
          "React / Next.js",
          "Vue / Nuxt",
          "React Hooks 与状态管理",
          "Tailwind CSS",
          "Vite / Webpack",
          "前端工程化与构建优化",
          "组件化与设计系统",
          "前端性能优化",
          "大型 Web 应用架构",
        ],
      },
      {
        category: "后端开发",
        items: [
          "Node.js",
          "NestJS / Egg.js / Koa",
          "Go",
          "RESTful API 设计",
          "MySQL / MongoDB",
          "Prisma ORM",
          "Redis",
          "Kafka",
          "数据库设计与性能优化",
          "缓存设计与异步任务处理",
        ],
      },
      {
        category: "工程架构与部署",
        items: [
          "Monorepo / Turborepo",
          "多语言项目协作与服务集成",
          "服务拆分与系统架构设计",
          "Docker / Docker Compose",
          "Nginx",
          "CI/CD",
          "Linux / Shell",
          "腾讯云",
          "Git / GitHub",
        ],
      },
      {
        category: "AI 应用与 Agent 开发",
        items: [
          "Large Language Models (LLM)",
          "AI Agent",
          "Function Calling / Tool Calling",
          "Prompt Engineering",
          "LLM API 集成",
          "业务工具封装与调用编排",
          "AI Agent 与后端服务集成",
          "大模型与专业计算引擎协同",
        ],
      },
      {
        category: "AI 辅助研发",
        items: [
          "Claude Code",
          "Agentic Coding Workflow",
          "AI 辅助需求分析与技术方案设计",
          "AI 辅助编码与代码重构",
          "AI 生成代码审查与质量把控",
          "AI 辅助测试、调试与问题排查",
          "Skills / MCP",
        ],
      },
    ],
  },
  resume: {
    kicker: "02 / Resume",
    title: "简历",
    name: "刘鹏.pdf",
    url: "/levy.pdf",
    tips: "点击下载简历",
  },
  works: {
    kicker: "03 / Works",
    title: "个人作品展示",
    desc: "持续学习、沉淀能力。",
    viewProject: "查看项目",
    items: [
      {
        title: "buildmind",
        description:
          "一次从兴趣出发的 AI 全栈独立开发实践。一直对游戏配装和 Build 研究感兴趣，于是决定自己做一款仁王3配装与计算平台。从产品构思、架构设计到前后端研发和部署，独立完成整个项目。采用 Turborepo 搭建 Monorepo 工程体系，前端使用 Next.js、TypeScript 和 Tailwind CSS，后端基于 NestJS、Prisma 和 MySQL 构建业务服务，并使用 Go 开发独立计算引擎，实现装备属性、词条及多层级套装效果的计算。在此基础上，集成大语言模型，基于 Tool Calling 构建 AI Agent，通过工具调用连接游戏数据、Build 管理及底层计算引擎，实现自然语言驱动的 Build 查询、计算与分析，让用户能够通过对话完成配装探索和辅助决策。项目涵盖游戏数据导入、装备管理、Build 编辑、效果计算、AI Agent、版本差异对比及历史版本恢复等功能。这也是一次融合全栈工程架构、领域计算引擎与大模型应用的独立产品实践。",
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
          "空窗期，有队友向我发起的创业邀请。1后端1前端1设计，3人成队的一款像素风web3作品。前端采用了Next.js、Tailwind CSS、Redux等基础技术栈，自研像素风 UI 组件；使用 PixiJS 渲染土地地图，集成 Unisat 钱包 API 实现 BTC 交互，使用 wagmi 读写 ETH 智能合约，并通过 Vercel 部署。",
        tech: ["React", "Nextjs", "Pixijs", "unisat", "wagmi"],
        github: "https://github.com/lanniuniu/w2w3-front",
        link: "https://w2w3-frontend-u771.vercel.app/",
      },
      {
        title: "go outing",
        description:
          "朋友的一个小tips, 实现一个户外亲子剧本互动的微信小程序。通过对实地经纬度和GPS定位的比较计算，来指定剧本的活动位置。",
        tech: ["uniapp", "eggjs", "mysql"],
        github: "https://github.com/orgs/go-outing/repositories",
        link: "https://github.com/orgs/go-outing/repositories",
      },
      {
        title: "个人博客",
        description:
          "大学毕业刚进入工作的那段时间，为了了解整个web应用的开发流程，而建立的个人博客网站。更是为了在学习工作中，不断记录总结。前端使用vue2作为基础框架，大都采用原生的js和css。后端使用eggjs、mongodb，实现对博客的增删改查，使用云服务器、docker部署。",
        tech: ["vue2", "js", "css", "eggjs", "mongoDB"],
        github: "https://github.com/lanniuniu/pw_front",
        link: "http://139.186.159.237/blog",
      },
    ],
  },
  footer: {
    title: "保持联系",
    desc: "如果你对合作、技术交流或职位机会感兴趣，欢迎联系我。",
    contacts: [
      {
        label: "邮箱",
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
    switchTo: "切换语言",
    current: "当前语言",
  },
  identity: {
    name: "刘鹏",
    email: "spiritsliu@gmail.com",
    github: "https://github.com/lanniuniu",
  },
};
