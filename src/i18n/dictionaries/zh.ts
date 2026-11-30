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
    role: "前端工程师 / AI全栈工程师",
    location: "中国",
    loading: "加载中",
    loadingSub: "SSR 渲染",
    loadingBody: "正在服务端渲染页面…",
  },
  hero: {
    greeting: "你好，我是",
    subtitle: "前端工程师 / AI全栈工程师",
    kicker: "01 / About",
  },
  about: {
    paragraphs: [
      "计算机相关专业全日制统招重本毕业，10年web开发，大厂经验，获得过2021、2022年两届腾讯开源协同奖。",
      "具有端到端全栈开发能力和实战经验。两次创业经历：独立开发的web3项目和全栈微信小程序项目。",
    ],
    summary:
      "热爱用代码解决真实问题。擅长在产品体验与工程实现之间找到平衡，关注性能、可维护性与长期演进。目前专注 Web 全栈开发，喜欢把复杂流程拆成清晰、可迭代的小步骤。",
    tagsLabel: "技术标签",
    tags: [],
    skills: [
      {
        category: "前端",
        items: [
          "JavaScript/TypeScript",
          "React全家桶",
          "vue全家桶",
          "Next.js",
          "Tailwind CSS",
          "Vite",
          "前端工程化",
        ],
      },
      {
        category: "后端",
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
        category: "其他能力",
        items: [
          "Claude Code",
          "AI编程和方案审查",
          "CI/CD",
          "Docker",
          "Nginx",
          "腾讯云",
        ],
      },
    ],
  },
  resume: {
    kicker: "02 / Resume",
    title: "简历",
    name: "刘鹏.pdf",
    url: "/resume-zh.pdf",
    tips: "点击下载简历",
  },
  works: {
    kicker: "03 / Works",
    title: "个人作品展示",
    desc: "持续学习、沉淀能力。",
    viewProject: "查看项目",
    items: [
      {
        title: "个人博客",
        description:
          "大学毕业刚进入工作的那段时间，为了了解整个web应用的开发流程，而建立的个人博客网站。更是为了在学习工作中，不断记录总结。前端使用vue2作为基础框架，大都采用原生的js和css。后端使用eggjs、mongodb，实现对博客的增删改查，使用云服务器、docker部署。",
        tech: ["vue2", "js", "css", "eggjs", "mongoDB"],
        link: "http://139.186.159.237/blog",
      },
      {
        title: "welcome to web3",
        description:
          "空窗期，有队友向我发起的创业邀请。1后端1前端1设计，3人成队的一款像素风web3作品。前端采用了Next.js、Tailwind CSS、Redux等基础技术栈，自研像素风 UI 组件；使用 PixiJS 渲染土地地图，集成 Unisat 钱包 API 实现 BTC 交互，使用 wagmi 读写 ETH 智能合约，并通过 Vercel 部署。",
        tech: ["React", "Nextjs", "Pixijs", "unisat", "wagmi"],
        link: "https://w2w3-frontend-u771.vercel.app/",
      },
      {
        title: "go outing",
        description:
          "朋友的一个小tips, 实现一个户外亲子剧本互动的微信小程序。通过对实地经纬度和GPS定位的比较计算，来指定剧本的活动位置。",
        tech: ["uniapp", "eggjs", "mysql"],
        link: "https://github.com/orgs/go-outing/repositories",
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
