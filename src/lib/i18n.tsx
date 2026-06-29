/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "zh";

const STORAGE_KEY = "dream-colour-language";

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export const COPY = {
  en: {
    language: {
      label: "Language",
      english: "EN",
      chinese: "中文",
    },
    nav: {
      home: "Home",
      about: "Journey",
      capabilities: "Capabilities",
      work: "Work",
      people: "People",
      sustainability: "Sustainability",
      future: "Future",
      startProject: "Start a project",
      toggleMenu: "Toggle menu",
    },
    common: {
      contact: "Contact",
      partners: "Partners",
      certifications: "Certifications",
      materials: "Materials",
      compliance: "Compliance",
      explore: "Explore",
      reachUs: "Reach us",
      viewCapabilities: "View capabilities",
      allWork: "All work",
      startProject: "Start a project",
      talkToTeam: "Talk to our team",
      requestPrivateDeck: "Request a private deck",
    },
    footer: {
      title: "Start with a brief.",
      address: ["Dream Colour Printing", "Dapeng New District, Shenzhen", "Guangdong, China"],
      copyright: "Dream Colour Printing",
    },
    notFound: {
      eyebrow: "— Error 404",
      title: "Page not found.",
      body: "That page has been moved or removed. Return to the main site.",
      action: "Back to home",
    },
    error: {
      eyebrow: "— Something went wrong",
      title: "This page did not load.",
      retry: "Try again",
      home: "Go home",
    },
    loader: {
      aria: "Loading Dream Colour",
    },
    hero: {
      eyebrow: "Dream Colour Printing · Guangdong",
      title: "Books engineered to unfold.",
      body: "Custom printing, paper engineering, and finishing for ambitious publishers.",
      start: "Start a project",
      work: "View the work",
    },
    home: {
      manifesto: {
        eyebrow: "Manifesto",
        title: "Every success starts with a Dream.",
        body: "We understand the importance of printing children's books in fostering imagination and creativity.",
      },
      capabilities: {
        eyebrow: "Capabilities",
        title: "First-tier products, built at scale.",
        body: "Dummy making, board book production and complex finishing are the center of the factory.",
      },
      work: {
        eyebrow: "Selected work",
        title: "Real formats.",
      },
      materials: {
        eyebrow: "Materials",
        title: "Practical alternatives, not decoration.",
      },
      partners: {
        title: "Built for demanding publishing teams.",
      },
      contact: {
        title: "Send the brief. We will route it to the right team.",
        location: "Dapeng New District, Shenzhen, Guangdong, China",
      },
    },
    about: {
      eyebrow: "Journey",
      title: "A human factory story, still in motion.",
      intro:
        "Dream Colour Printing is an international printing solutions provider in Guangdong, China. It was established in 2000 as a family-owned business.",
      focusEyebrow: "Focus",
      focusTitle: "Children's books, board books, novelty formats and paper packaging.",
      focusBody:
        "The old factory strength is still the core: board books, book-plus products, touch-and-feel, pop-ups, wipe-clean, sound modules, limpbound, casebound, saddle stitch and Wire-O work.",
      productionScope: "View production scope",
      leadershipEyebrow: "Leadership",
      leadershipTitle: "Built by people, not by a script.",
      cultureEyebrow: "A day at Dream Colour",
      cultureTitle: "Warm routines make difficult work easier.",
      cultureIntro:
        "The culture is visible in small habits: proper rest, shared food, practical conversations and respect for the people who make complex books possible.",
      partnersTitle: "Qualified for demanding clients.",
      briefTitle: "For new briefs, use one line.",
      briefBody:
        "Send the format, quantity, schedule and market. The reception team will route it to the right person.",
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "Printing, binding, finishing and paper engineering.",
      intro: "The factory is strongest where publishing, hand work and engineered formats meet.",
      factoryEyebrow: "Factory intelligence",
      factoryTitle: "Small enough to adapt. Strong enough to scale.",
      factoryBody:
        "Dream Colour's advantage is not a bigger warehouse. It is the mix of automation, hand knowledge, modified tooling and production teams who understand unusual book structures.",
      capacity: "Monthly capacity",
      npd: "NPD",
      npdTitle: "New product development, measured in days.",
      npdBody:
        "The PDF describes the NPD model as speed, sourcing and suggestions: fast mock-ups, component alternatives and paper-engineering review before mass production.",
      investment: "Investment",
      investmentTitle: "Recent equipment, kept current.",
      availability: "Ask about current availability",
    },
    portfolio: {
      eyebrow: "Our work",
      title: "Public formats from the showcase.",
      intro:
        "Board books, boxsets, components and picture books. The private work stays private; the format range is visible here.",
      formatIndex: "Format index",
      moreNames: "More public showcase names.",
    },
    people: {
      eyebrow: "People",
      title: "The people behind the work.",
      intro:
        "Meet the leadership, daily culture and regional handoff model that keep complex book projects moving clearly.",
      mapEyebrow: "Regional routing",
      mapTitle: "Four regions, one careful handoff.",
      galleryEyebrow: "Team atmosphere",
      galleryTitle: "Artistic portraits, not ID photos.",
      galleryBody:
        "These images set the tone for the team page: warm light, natural expressions and a human sense of work.",
      profileEyebrow: "Regional handoff",
      profileTitle: "Send one clear brief. The right team takes it from there.",
      contactBody:
        "Each region card explains how project questions are routed, what details help first, and how factory teams join the conversation.",
      focusLabel: "Focus",
      handoffLabel: "Handoff",
      briefTipsLabel: "Useful brief details",
      sendDetails: "Send project details",
    },
    sustainability: {
      eyebrow: "Sustainability",
      title: "Certifications first. Claims second.",
      intro:
        "The public site emphasizes environmental responsibility, quality systems, recycling and certified production. Project-specific proof should be confirmed at quotation.",
      materialThinking: "Material thinking",
      materialTitle: "Substitute where the design still works.",
      practices: "Production practices",
      proofTitle: "Keep the proof with the project.",
      proofOne:
        "The old site lists ISO 9001:2015 and ISO 14001:2015, recycling of production leftovers, solar energy and continuous ink systems.",
      proofTwo:
        "For each title, confirm paper, finishing, packing and certification requirements before quoting.",
      documentation: "Ask for documentation",
    },
    future: {
      eyebrow: "Future formats",
      title: "New ideas, still made from paper first.",
      intro:
        "The 2026 deck points toward value-added books, interactive formats and practical material substitution.",
      smartIdeas: "Smart ideas",
      smartTitle: "Replace material complexity with design intelligence.",
      directions: "Product directions",
      discuss: "Discuss a new format",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Send the brief.",
      location: "Dapeng New District, Shenzhen, Guangdong, China",
      draftLabel: "Brief draft",
      draftReady: "Brief draft ready.",
      draftIntro:
        "Your project details are organized below so the next conversation can start with the right production context.",
      summaryTitle: "Prepared details",
      summaryNote:
        "Copy this brief into your preferred email or procurement workflow when you are ready to contact the team.",
      copyBrief: "Copy brief",
      copySuccess: "Brief copied.",
      copyError: "Copy failed. Please select and copy the summary manually.",
      editBrief: "Edit brief",
      startAnother: "Start another",
      projectDetails: "Project details",
      submit: "Prepare brief",
      referenceMessage:
        "Reference format: {format}. Please add trim size, page count, binding, finishing, packing and delivery location.",
      form: {
        name: "Name",
        company: "Company",
        email: "Email",
        market: "Market",
        productType: "Product type",
        quantity: "Quantity",
        timeline: "Timeline",
        message: "Message",
        selectOne: "Select one",
      },
      placeholders: {
        name: "Your name",
        company: "Publisher / studio",
        email: "name@company.com",
        market: "US, UK, EU, AU...",
        quantity: "Multiple quantities accepted",
        timeline: "Sample date / ship date",
        message:
          "Format, trim size, page count, binding, finishing, packing, delivery location and any certification needs.",
      },
      errors: {
        name: "Please add your name.",
        company: "Please add your company.",
        email: "Please add a valid email.",
        market: "Please add your market.",
        productType: "Please choose a product type.",
        quantity: "Please add a quantity range.",
        timeline: "Please add a timeline.",
        message: "Please add a little more detail.",
      },
    },
    aria: {
      selectedWork: "Dream Colour selected work carousel",
      partners: "Dream Colour publishing partners",
      map: "Dream Colour Guangdong map",
      mapImage: "Satellite map near Dream Colour Printing in Dapeng, Shenzhen",
      packaging: "Dream Colour packaging production",
      office: "Dream Colour office and factory space",
      printing: "Dream Colour printing equipment",
      samples: "Dream Colour samples and mock-ups",
      finishing: "Finishing and material reference samples",
      paperMaterials: "Paper material and finishing sample fan",
    },
  },
  zh: {
    language: {
      label: "语言",
      english: "EN",
      chinese: "中文",
    },
    nav: {
      home: "首页",
      about: "历程",
      capabilities: "能力",
      work: "作品",
      people: "团队",
      sustainability: "可持续",
      future: "未来",
      startProject: "开始项目",
      toggleMenu: "打开菜单",
    },
    common: {
      contact: "联系",
      partners: "合作伙伴",
      certifications: "认证",
      materials: "材料",
      compliance: "合规",
      explore: "浏览",
      reachUs: "联系地址",
      viewCapabilities: "查看生产能力",
      allWork: "全部作品",
      startProject: "开始项目",
      talkToTeam: "联系团队",
      requestPrivateDeck: "索取内部资料",
    },
    footer: {
      title: "从项目简报开始。",
      address: ["Dream Colour Printing", "中国广东省深圳市", "大鹏新区"],
      copyright: "Dream Colour Printing",
    },
    notFound: {
      eyebrow: "— 404 错误",
      title: "页面不存在。",
      body: "该页面可能已移动或删除，请返回主站。",
      action: "返回首页",
    },
    error: {
      eyebrow: "— 出现错误",
      title: "页面未能加载。",
      retry: "重试",
      home: "返回首页",
    },
    loader: {
      aria: "Dream Colour 加载中",
    },
    hero: {
      eyebrow: "Dream Colour Printing · 广东",
      title: "让书本以结构展开。",
      body: "为国际出版团队提供定制印刷、纸艺工程与后道工艺。",
      start: "开始项目",
      work: "查看作品",
    },
    home: {
      manifesto: {
        eyebrow: "宣言",
        title: "每一次成功，都始于一个 Dream。",
        body: "我们理解儿童图书印刷对于激发想象力和创造力的重要性。",
      },
      capabilities: {
        eyebrow: "生产能力",
        title: "一线产品能力，规模化交付。",
        body: "打样、板纸书生产和复杂后道工艺，是工厂的核心能力。",
      },
      work: {
        eyebrow: "精选作品",
        title: "真实产品形态。",
      },
      materials: {
        eyebrow: "材料",
        title: "实用替代，而非装饰。",
      },
      partners: {
        title: "服务高要求的出版团队。",
      },
      contact: {
        title: "发送项目简报，我们会转给合适团队。",
        location: "中国广东省深圳市大鹏新区",
      },
    },
    about: {
      eyebrow: "历程",
      title: "一个仍在前进的、有人的工厂故事。",
      intro:
        "Dream Colour Printing 是位于中国广东的国际化印刷解决方案供应商，2000 年创立，为家族经营企业。",
      focusEyebrow: "聚焦",
      focusTitle: "儿童图书、板纸书、异形结构书与纸品包装。",
      focusBody:
        "工厂的核心优势仍然集中在板纸书、书加产品、触摸书、立体书、擦写书、声音模块、软精装、精装、骑马钉和 Wire-O 装订。",
      productionScope: "查看生产范围",
      leadershipEyebrow: "领导者",
      leadershipTitle: "由真实的人，而不是标准话术建立起来。",
      cultureEyebrow: "Dream Colour 的一天",
      cultureTitle: "温暖的日常，让困难的工作更容易完成。",
      cultureIntro:
        "企业文化藏在小习惯里：真正的休息、一起吃饭、自然沟通，以及对完成复杂图书的人保持尊重。",
      partnersTitle: "满足高要求客户的资质与能力。",
      briefTitle: "新项目，请先发一份简报。",
      briefBody: "请附上产品形态、数量、时间计划和目标市场。前台团队会转给合适的负责人。",
    },
    capabilities: {
      eyebrow: "生产能力",
      title: "印刷、装订、后道与纸艺工程。",
      intro: "工厂最擅长出版产品、手工装配与工程化结构交汇的项目。",
      factoryEyebrow: "工厂智慧",
      factoryTitle: "足够灵活，也足够有规模。",
      factoryBody:
        "Dream Colour 的优势不是更大的仓库，而是自动化、手工经验、改造工具和懂复杂结构书的生产团队结合在一起。",
      capacity: "月产能",
      npd: "新品开发",
      npdTitle: "以天为单位推进新品开发。",
      npdBody:
        "2026 公司资料将 NPD 概括为速度、采购和建议：快速 mock-up、部件替代方案，以及量产前的纸艺工程评审。",
      investment: "设备投入",
      investmentTitle: "持续更新的近期设备。",
      availability: "咨询当前产能",
    },
    portfolio: {
      eyebrow: "作品",
      title: "来自公开展示的产品形态。",
      intro: "板纸书、盒装套装、组件和图画书。私密项目仍然保密，这里只展示可公开的形态范围。",
      formatIndex: "形态索引",
      moreNames: "更多公开展示名称。",
    },
    people: {
      eyebrow: "团队",
      title: "作品背后的人。",
      intro: "这里展示领导者、日常文化和区域协作方式，让复杂图书项目从一开始就能被清楚交接。",
      mapEyebrow: "区域分流",
      mapTitle: "四个区域，一次清晰交接。",
      galleryEyebrow: "团队氛围",
      galleryTitle: "艺术肖像，而不是证件照。",
      galleryBody: "这些图片定义团队页的气质：温暖光线、自然表情，以及真实工作的人的质感。",
      profileEyebrow: "区域协作",
      profileTitle: "先发一份清晰简报，后续由合适团队承接。",
      contactBody: "每个区域卡片说明项目问题如何分流、哪些信息最有帮助，以及工厂团队如何加入沟通。",
      focusLabel: "关注重点",
      handoffLabel: "交接方式",
      briefTipsLabel: "建议提供的信息",
      sendDetails: "发送项目详情",
    },
    sustainability: {
      eyebrow: "可持续",
      title: "先看认证，再谈声明。",
      intro: "旧官网强调环保责任、质量体系、回收和认证生产。具体项目的证明文件应在报价阶段确认。",
      materialThinking: "材料思考",
      materialTitle: "在设计仍然成立的地方替代材料。",
      practices: "生产实践",
      proofTitle: "每个项目都要保留对应证明。",
      proofOne: "旧官网列出 ISO 9001:2015、ISO 14001:2015、生产余料回收、太阳能和连续供墨系统。",
      proofTwo: "每一本书都应在报价前确认纸张、后道、包装和认证要求。",
      documentation: "索取证明文件",
    },
    future: {
      eyebrow: "未来形态",
      title: "新想法，仍以纸为先。",
      intro: "2026 公司资料指向高附加值图书、互动形态和实用材料替代。",
      smartIdeas: "智能想法",
      smartTitle: "用设计智慧替代材料复杂度。",
      directions: "产品方向",
      discuss: "讨论新形态",
    },
    contactPage: {
      eyebrow: "联系",
      title: "发送项目简报。",
      location: "中国广东省深圳市大鹏新区",
      draftLabel: "项目简报",
      draftReady: "项目简报已整理。",
      draftIntro: "你的项目细节已整理如下，后续沟通可以直接从生产关键信息开始。",
      summaryTitle: "已整理信息",
      summaryNote: "准备联系团队时，可以把这份简报复制到你的邮件或采购流程中。",
      copyBrief: "复制简报",
      copySuccess: "简报已复制。",
      copyError: "复制失败，请手动选择并复制摘要。",
      editBrief: "编辑简报",
      startAnother: "重新填写",
      projectDetails: "项目详情",
      submit: "整理简报",
      referenceMessage: "参考形态：{format}。请补充成品尺寸、页数、装订、后道、包装和交付地点。",
      form: {
        name: "姓名",
        company: "公司",
        email: "邮箱",
        market: "市场",
        productType: "产品类型",
        quantity: "数量",
        timeline: "时间计划",
        message: "留言",
        selectOne: "请选择",
      },
      placeholders: {
        name: "你的姓名",
        company: "出版社 / 工作室",
        email: "name@company.com",
        market: "美国、英国、欧盟、澳洲等",
        quantity: "可填写多个数量区间",
        timeline: "打样日期 / 出货日期",
        message: "产品形态、成品尺寸、页数、装订、后道、包装、交付地点和认证要求。",
      },
      errors: {
        name: "请填写姓名。",
        company: "请填写公司名称。",
        email: "请填写有效邮箱。",
        market: "请填写目标市场。",
        productType: "请选择产品类型。",
        quantity: "请填写数量范围。",
        timeline: "请填写时间计划。",
        message: "请补充更多项目细节。",
      },
    },
    aria: {
      selectedWork: "Dream Colour 精选作品轮播",
      partners: "Dream Colour 出版合作伙伴",
      map: "Dream Colour 广东地图",
      mapImage: "Dream Colour Printing 深圳大鹏附近卫星地图",
      packaging: "Dream Colour 包装生产",
      office: "Dream Colour 办公与工厂空间",
      printing: "Dream Colour 印刷设备",
      samples: "Dream Colour 样品与 mock-up",
      finishing: "后道工艺和材料参考样品",
      paperMaterials: "纸张材料和后道工艺样张扇面",
    },
  },
} as const;

export type Copy = (typeof COPY)[Language];

export const DATA_TRANSLATIONS = {
  companyFacts: {
    Established: {
      label: "创立",
      note: "家族经营的国际化印刷解决方案供应商。",
    },
    Facility: {
      label: "厂房",
      note: "现位于大鹏新区，2022 年迁入。",
    },
    "Seasonal staff": {
      label: "季节性员工",
      note: "人员规模会随生产淡旺季变化。",
    },
    "Average equipment age": {
      label: "设备平均年限",
      note: "面向常规生产与手工装配的现代儿童图书制造工厂。",
    },
  },
  capacityProducts: {
    "Saddle stitch": "骑马钉",
    Limpbound: "软精装",
    "Board books": "板纸书",
    Casebound: "精装书",
    "Novelty books": "异形结构书",
    Boxsets: "盒装套装",
    "Wire-O & spiral": "Wire-O 与螺旋装",
    "Flash cards": "闪卡",
  },
  units: {
    "copies / month": "册 / 月",
  },
  capabilityGroups: {
    Publishing: {
      title: "出版产品",
      body: "板纸书、异形结构、立体书、翻翻页、触摸书、声音模块、软精装、精装和骑马钉图书。",
    },
    Samples: {
      title: "样品",
      body: "由内部纸艺工程师、样品师和跨部门生产评审支持结构白样与印刷样。",
    },
    Printing: {
      title: "印刷",
      body: "海德堡单张纸印刷机、当前四色设备投入、印刷扫描摄像和生产质量控制。",
    },
    Binding: {
      title: "装订",
      body: "板纸书装订、异形书产线、锁线、骑马钉、平装、Wire-O 和螺旋装。",
    },
    Finishing: {
      title: "后道",
      body: "烫金、压凸、压凹、局部 UV、喷边、触摸材料应用和材料替代方案。",
    },
    Packaging: {
      title: "包装",
      body: "天地盒、书套、展示架、纸盒以及书加产品套装。",
    },
  },
  npdPoints: {
    "1-2 days for mock-ups": "mock-up 1-2 天",
    "3-5 days for normal dummies": "普通白样 3-5 天",
    "5-7 days for novelty dummies": "异形结构白样 5-7 天",
    "7 skilled dummy workers": "7 名熟练样品师",
    "2 professional paper engineers": "2 名专业纸艺工程师",
  },
  investmentLines: {
    "2024: automatic deboss/emboss, auto-gluing, touch-and-feel application, section-sewn, saddle stitch, paperback binding, novelty binding and spot UV.":
      "2024：自动压凹/压凸、自动上胶、触摸材料应用、锁线、骑马钉、平装装订、异形装订和局部 UV。",
    "2025: 4C Heidelberg Speed Master, foil stamping, section-sewn, novelty board book line, spray-edge, Walmart and Dollar Tree certifications.":
      "2025：四色海德堡 Speed Master、烫金、锁线、异形板纸书产线、喷边，以及 Walmart 和 Dollar Tree 认证。",
    "2026: continued investment in experienced product engineers and mono-order press growth.":
      "2026：持续投入经验丰富的产品工程师，并提升专单印刷能力。",
  },
  smartIdeas: {
    "Substituting plastic with card or paper-based materials": "用卡纸或纸基材料替代塑料",
    "Foil and embossing used as tactile alternatives": "用烫金和压凸作为触感替代",
    "Coloured corrugated materials as alternatives to rubber and plush":
      "用彩色瓦楞材料替代橡胶和毛绒",
    "Organic materials such as flax for tactile grain": "用亚麻等有机材料呈现触感纹理",
    "Corner binding and fold-out formats": "角装订与折页展开结构",
    "Embossing and spot UV used to mimic fabric, nets and embroidery":
      "用压凸和局部 UV 模拟织物、网面和刺绣效果",
  },
  workCategories: {
    All: "全部",
    "Board Books": "板纸书",
    Boxsets: "盒装套装",
    Components: "组件",
    "Picture Books": "图画书",
  },
  workTitles: {
    "Normal books with die-cuts": "带模切的普通图书",
    "Novelty books": "异形结构书",
    "Pop-up books": "立体书",
    "Slider books": "滑轨书",
    "Sound module books": "声音模块书",
    "Tabbed books": "标签书",
    "Touch&feel books": "触摸书",
    "Wheel books": "转盘书",
    Boxset: "盒装套装",
    "Sound Modules": "声音模块",
  },
  workDescriptions: {
    "Normal books with die-cuts": "带模切页面和受控后道的图画书生产。",
    "Novelty books": "面向互动儿童图书形态的工程化板纸书结构。",
    "Pop-up books": "以结构评审为核心的手工装配立体书跨页。",
    "Slider books": "围绕顺畅、稳定互动设计的纸质滑动机构。",
    "Sound module books": "为声音模块和组件装配预留生产路径的板纸书。",
    "Tabbed books": "需要精准模切、装订和耐用性检查的标签板纸书。",
    "Touch&feel books": "结合安全性和粘合表现评审的触感材料应用。",
    "Wheel books": "用于干净转动和装配一致性的纸质旋转组件。",
    Boxset: "将图书与包装一起评审的书加产品套装。",
    "Sound Modules": "当音频硬件成为产品计划一部分时的组件型项目。",
  },
  showcaseNames: {
    "Normal books with die-cuts": "带模切的普通图书",
    "Novelty books": "异形结构书",
    "Pop-up books": "立体书",
    "Slider books": "滑轨书",
    "Sound module books": "声音模块书",
    "Tabbed books": "标签书",
    "Touch&feel books": "触摸书",
    "Wheel books": "转盘书",
    "Botton&Lid": "天地盖",
    "Display shelf": "展示架",
    Slipcase: "书套",
    "Different pens": "不同笔类",
    "Plush & Embroidery": "毛绒与刺绣",
    "Sound Modules": "声音模块",
    Stickers: "贴纸",
    "Book with inserts": "带插入件的图书",
    "Cased limpbound books": "软精装套壳书",
    "Chinese binding": "中式装订",
    "Colouring books": "涂色书",
    Puzzles: "拼图",
    "Wire-O & Spiral": "Wire-O 与螺旋装",
  },
  leadershipStories: {
    albert: {
      role: "创始人",
      paragraphs: [
        "Albert Chan 从零开始建立 Dream Colour，先从认真照顾一个个小项目做起，再慢慢找到普通印刷厂常常说“不”的地方。",
        "Logo 的出发点很简单：色彩应该让工作显得开放、慷慨、有生命力。这个信念至今仍影响公司看待书本、机器和人的方式。",
      ],
      details: [
        "从实际解决问题起步，而不是从仪式感起步。",
        "选择复杂工艺和定制设备作为差异化方向。",
        "形成了重视耐心、温和与技术好奇心的文化。",
      ],
    },
    snowy: {
      role: "副总裁",
      paragraphs: [
        "Snowy Peng 是把这种文化带入 Dream Colour 下一阶段的关键领导者之一。",
        "她的作用体现在团队沟通方式里：直接、谨慎、务实，也让人在复杂项目进入生产前有空间把问题说清楚。",
      ],
      details: [
        "与 Albert 共同参与客户、生产和团队决策。",
        "代表一种现代领导方式，而不是把关怀写成口号。",
        "让工厂日常里始终保留人的温度。",
      ],
    },
  },
  cultureMoments: {
    naptime: {
      title: "一天中真正停下来的时间。",
      body: "午休是被认真保护的时间。可放平的午休椅让员工能真正恢复，再进入下午的工作。",
    },
    dinner: {
      title: "晚餐、交谈，然后回到手艺。",
      body: "团队会一起吃饭、自然聊天。这些事情很日常，却说明公司希望人在这里感到怎样的关系。",
    },
  },
  peopleRegions: {
    us: {
      name: "美国",
      routing: "面向美国出版团队的销售与 CSR 分流。",
      focus: "交期、零售要求、安全测试、外箱包装和季节性复单项目。",
      handoff: "先按产品形态、数量和合规需求评审简报，再把样品和报价问题交给生产团队。",
      briefTips: ["目标零售或学校渠道", "数量阶梯和交付窗口", "测试、标签和包装要求"],
    },
    europe: {
      name: "欧洲",
      routing: "面向英国与欧洲大陆出版客户的项目分流。",
      focus: "板纸书、异形结构、纸基材料替代、认证文件和多语言版本。",
      handoff: "出版、材料和文件需求会在早期合并评审，让报价能反映完整项目要求。",
      briefTips: ["语言版本和共用组件", "纸张、板材和后道偏好", "需要的认证或审核文件"],
    },
    australia: {
      name: "澳大利亚",
      routing: "面向澳洲和太平洋地区伙伴的报价与生产分流。",
      focus: "考虑运输节奏的排期、紧凑形态、特殊后道和清晰的样品确认节点。",
      handoff: "项目记录会围绕打样、运输路线、包装方案和最终交付时间整理。",
      briefTips: ["需要的样品日期", "港口或交付目的地", "包装方式和外箱限制"],
    },
    china: {
      name: "中国",
      routing: "面向工厂、工程和生产沟通的中国团队。",
      focus: "纸艺工程、白样制作、治具、生产计划、看色和最终装配。",
      handoff: "简报清楚后，工厂团队会同步结构、材料、设备路径和质量控制节点。",
      briefTips: ["成品尺寸、页数和装订", "特殊组件或机关", "后道、包装和质检关注点"],
    },
  },
  factoryVisuals: {
    automation: {
      title: "自动化旁边，仍然有人在判断。",
      body: "Dream Colour 足够小，可以直接解决不寻常的问题；也足够技术化，能在需要稳定重复的地方使用自动化。",
    },
    "custom-machinery": {
      title: "机器围绕书本被调整。",
      body: "遇到标准产线不能干净处理的形态，团队会围绕结构改造工具、治具和工艺步骤。",
    },
    "material-detail": {
      title: "材料决定保持可见。",
      body: "纸张、油墨、胶水、板厚和后道被当作同一个产品来评审，而不是互不相关的生产事项。",
    },
    "ink-control": {
      title: "色彩是一种生产纪律。",
      body: "品牌对于色彩的承诺，会落实到看样、表面测试和受控的后道选择里。",
    },
  },
  futureFormats: {
    "Interactive game books": {
      title: "互动游戏书",
      body: "可重复使用的静电贴、骰子、卡片、拼图和活动型图书形态。",
    },
    "Glow and scratch effects": {
      title: "夜光与刮刮效果",
      body: "夜光浆、刮刮膜和揭示机制，用于以玩乐为核心的标题。",
    },
    "Sound and audio modules": {
      title: "声音与音频模块",
      body: "当声音成为故事一部分时，提供定制音频形态和模块产品。",
    },
    Miniaturisation: {
      title: "小型化",
      body: "更小规格、多套装项目和带特殊后道的精致小开本版本。",
    },
  },
  productTypes: {
    "Board books": "板纸书",
    "Novelty books": "异形结构书",
    "Pop-up books": "立体书",
    "Touch & feel": "触摸书",
    "Sound module books": "声音模块书",
    Boxsets: "盒装套装",
    Packaging: "包装",
    Other: "其他",
  },
} as const;

function getPreferredLanguage(): Language {
  if (typeof window === "undefined") return "en";

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    return "en";
  }

  return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Ignore private-mode storage failures.
    }
  };

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  useEffect(() => {
    setLanguageState(getPreferredLanguage());
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "zh" ? "en" : "zh"),
    }),
    [language],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
}

export function useCopy() {
  const { language } = useI18n();
  return COPY[language];
}

export function translateValue<T extends string>(
  language: Language,
  map: Partial<Record<T, string>>,
  value: T,
) {
  return language === "zh" ? (map[value] ?? value) : value;
}
