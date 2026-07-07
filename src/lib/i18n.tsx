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
      about: "About",
      capabilities: "Manufacturing",
      work: "Formats",
      people: "Team",
      sustainability: "Sustainability",
      future: "Future",
      startProject: "Project Brief",
      toggleMenu: "Toggle menu",
    },
    common: {
      contact: "Project Brief",
      partners: "Partners",
      certifications: "Certifications",
      materials: "Materials",
      compliance: "Compliance",
      explore: "Explore",
      reachUs: "Reach us",
      viewCapabilities: "View manufacturing",
      allWork: "All formats",
      startProject: "Prepare project brief",
      talkToTeam: "Prepare a brief",
      requestPrivateDeck: "Request a private deck",
    },
    footer: {
      title: "Start with a project brief.",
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
      title: "Master paper craft meets high-speed German automation.",
      body: "Precision manufacturing for global publishing teams, from interactive children's pop-ups and fine art coffee-table books to religious editions, adult bestsellers with complex edge printing, gift sets, and growing luxury packaging programs.",
      start: "Prepare project brief",
      work: "View formats",
    },
    home: {
      manifesto: {
        eyebrow: "Manifesto",
        title: "Every success starts with a Dream.",
        body: "At Dream Colour Printing, every exceptional book begins with a partnership built on trust, precision and sincerity. We believe ambitious publishing work needs both exact manufacturing discipline and a team that communicates with care.",
      },
      narrative: {
        eyebrow: "Factory story",
        title: "A 24,000 sqm manufacturing campus built for complex books.",
        body: "From our Dapeng campus, Dream Colour combines globally respected German Heidelberg printing, advanced edge-printing investment and custom-rigged automated assembly lines. Whether the brief is a complex sprayed-edge adult bestseller, a fine art coffee-table book, a religious edition, an intricate 3D pop-up, a gift set or a luxury packaging program, the work is planned for consistent quality at global production scale.",
      },
      showcase: {
        eyebrow: "Cinematic showcase",
        title: "Ink, hands and moving machinery.",
      },
      capabilities: {
        eyebrow: "Manufacturing",
        title: "German automation, human paper craft.",
        body: "Five custom assembly lines, Heidelberg sheet-fed presses and a 24-48 hour white-dummy workflow help the team remove production bottlenecks before they slow a complex paper structure.",
      },
      work: {
        eyebrow: "Product formats",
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
      eyebrow: "About",
      title: "A family-owned printing company, still in motion.",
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
      wellbeingEyebrow: "Factory culture",
      wellbeingTitle: "Kindness first, well-being before speed, craft without compromise.",
      wellbeingBody:
        "World-class products are created by people who feel valued, rested and ready. Since 2000, Dream Colour has cultivated a people-first factory culture where artisans, machine operators and customer support teams can take pride in every book they help make. After the daily communal hot lunch, the lights dim across the workshop for a traditional one-hour midday rest. Protecting that pause keeps the next shift safer, calmer and sharper for the inspection work that complex books demand.",
      partnersTitle: "Qualified for demanding clients.",
      briefTitle: "For new briefs, use one line.",
      briefBody:
        "Send the format, quantity, schedule and market. The reception team will route it to the right person.",
    },
    capabilities: {
      eyebrow: "Manufacturing",
      title: "Precision Heidelberg printing, advanced edge work and automated paper engineering.",
      intro:
        "Presses, custom automation, edge printing, finishing, product capacity, white dummies and supply-chain options sit together here.",
      factoryEyebrow: "Factory intelligence",
      factoryTitle: "Small enough to adapt. Strong enough to scale.",
      factoryBody:
        "Dream Colour's advantage is not a bigger warehouse. It is the mix of automation, hand knowledge, modified tooling and production teams who understand unusual book structures.",
      scaleEyebrow: "Scale",
      scaleTitle:
        "Built for complex craft: precision Heidelberg presses and advanced edge printing.",
      scaleBody:
        "The production floor is anchored by the German Heidelberg XL-106-8P 8-colour press, supported by 5-colour and 4-colour Heidelberg presses. Together they provide more than 15 million high-precision sheets of monthly equipment capacity for demanding publishing and packaging programs.",
      pressFleet: "Heidelberg press fleet",
      assemblyEyebrow: "Custom automation",
      assemblyTitle: "Efficiency by design: custom automation that breaks production bottlenecks.",
      assemblyBody:
        "Dream Colour takes a different route from factories that rely mainly on slow manual assembly. Internal engineering know-how is used to adapt automated cementing, locating and paper-feeding lines around complex board-book and novelty structures so repeat folds, glue placement and positioning can move faster while staying consistent.",
      speedEyebrow: "Speed engineered in",
      speedTitle: "Custom automation removes bottlenecks before they reach production.",
      speedBody:
        "On five specialized assembly lines, complex folding, gluing and locating steps can be translated into repeatable automated motion. That raises production speed while protecting the structural consistency that interactive, novelty and pop-up books need.",
      edgeEyebrow: "Advanced finishing",
      edgeTitle:
        "Advanced edge printing for bestsellers, collector editions and religious publishing.",
      edgeBody:
        "To serve demand from adult bestsellers, fantasy collector editions and religious publishing, Dream Colour prepares automated edge-finishing paths for sprayed, gilded and multi-colour illustrated effects on closed book blocks, with spray-edge capacity listed at 3,000 books per day.",
      sourceMachineList: "Equipment data from Dream Colour machine list.",
      equipmentFleet: {
        eyebrow: "Equipment fleet",
        title: "The full production chain, not only the presses.",
        body: "From prepress and Heidelberg printing to die cutting, surface finishing, binding, packaging and custom assembly, the equipment list shows how complex paper products move through a connected factory system.",
        machinesLabel: "Machines in this group",
        selectedLabel: "Selected equipment",
        sourcePrefix: "Machine list page",
        filters: {
          All: "All",
          Prepress: "Prepress",
          Printing: "Printing",
          Cutting: "Cutting",
          Finishing: "Finishing",
          Binding: "Binding",
          Packaging: "Packaging",
          Assembly: "Assembly",
        },
      },
      mediaFrame: "Production photography frame",
      productCapacityNote:
        "Product capacity follows the 2026 company deck. Equipment-level capacity is shown separately from the machine list.",
      capacity: "Monthly capacity",
      npd: "NPD",
      npdTitle: "New product development, measured in days.",
      npdBody:
        "Efficiency is built into the workflow before mass production begins. A dedicated prototyping lab with seven master dummy artisans and two senior paper engineers can complete physical structure dummies and white samples in 24 to 48 hours, helping North American and European publishing teams save critical early preparation time.",
      investment: "Investment",
      investmentTitle: "Recent equipment, kept current.",
      availability: "Ask about current availability",
    },
    portfolio: {
      eyebrow: "Formats",
      title: "Product formats for a clearer brief.",
      intro:
        "Board books, boxsets, components, picture books, luxury slipcases, custom packaging, advent calendars and puzzle sets. Private titles stay private; use these public format references to shape the brief.",
      formatIndex: "Reference index",
      moreNames: "More public format references.",
    },
    people: {
      eyebrow: "Team",
      title: "The team that carries the brief.",
      intro:
        "Meet the leadership, regional handoff model, CSR support and team culture that keep complex book projects moving clearly.",
      teamExplorer: {
        eyebrow: "The team",
        title: "154 people around one production culture.",
        body: "Browse the people behind leadership, territory desks, CSR support, engineering, dummy making and factory craft.",
        dragHint: "Drag to navigate",
        teamCountLabel: "Team",
        territoryCountLabel: "Territory desks",
        filters: {
          all: "All",
          location: "Location",
          leadership: "Leadership",
        },
        regions: {
          USA: "USA",
          Europe: "Europe",
          Australia: "Australia",
          "China & Asia": "China & Asia",
          Factory: "Factory",
        },
      },
      profileShowcase: {
        eyebrow: "Leadership and territory desks",
        title: "People to open when the brief gets real.",
        body: "The leadership team sets the production culture. Regional leads keep publishing questions clear before engineering, sampling and production teams join the work.",
        territoryEyebrow: "Regional leads",
        territoryTitle: "Four desks for global publishing teams.",
        leadershipLabel: "Leadership",
        globalRegion: "Global",
        cardHint: "Select a profile",
        viewAllProfiles: "View all",
        allProfilesEyebrow: "All profiles",
        allProfilesTitle: "Six people, one handoff rhythm.",
        allProfilesBody:
          "Browse the leadership and territory desks together. Select a person to open the detailed profile drawer without leaving the people page.",
        closeAllProfiles: "Close all",
        openProfile: "Open profile",
        closeProfile: "Close",
        profileLabel: "Profile",
        detailsLabel: "Working notes",
      },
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
      territoryEyebrow: "Global territory desks",
      territoryTitle: "Regional leads with dedicated CSR support.",
      territoryBody:
        "Each desk combines a territory lead with customer service representatives who keep overseas publishers informed, calm and supported through complex production decisions.",
      leadLabel: "Territory lead",
      csrLabel: "CSR team",
      supportLabel: "How they support clients",
      craftEyebrow: "Factory culture & craft",
      craftTitle: "Well-rested people make sharper books.",
      craftBody:
        "The factory culture is built around care, shared routines and skilled hands. The same warmth that protects lunch, rest and community also supports the dummy room when clients need fast structural answers.",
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
    malaysia: {
      eyebrow: "Malaysia manufacturing partner",
      title: "Supply-chain resilience: a China-Malaysia manufacturing cooperation model.",
      body: "Dream Colour's main manufacturing base remains in Shenzhen Dapeng, with Malaysia positioned as a partner route for publishers who need production choices outside mainland China. The model is framed around supply-chain resilience, regional production options and quality alignment with the Dapeng engineering and inspection team.",
      points: [
        "Main engineering and planning anchor remains the Dapeng campus.",
        "Malaysia is presented as an additional regional production choice, not a replacement claim.",
        "Project routing, quality checks and compliance evidence are confirmed brief by brief.",
      ],
      mediaLabel: "Malaysia facility and production floor",
    },
    contactPage: {
      eyebrow: "Project Brief",
      title: "Prepare the project brief.",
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
      about: "公司",
      capabilities: "制造能力",
      work: "产品形态",
      people: "团队协作",
      sustainability: "可持续",
      future: "未来",
      startProject: "项目简报",
      toggleMenu: "打开菜单",
    },
    common: {
      contact: "项目简报",
      partners: "合作伙伴",
      certifications: "认证",
      materials: "材料",
      compliance: "合规",
      explore: "浏览",
      reachUs: "联系地址",
      viewCapabilities: "查看制造能力",
      allWork: "全部产品形态",
      startProject: "准备项目简报",
      talkToTeam: "准备简报",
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
      title: "匠心纸艺，邂逅德国高速自动化。",
      body: "为全球出版团队提供精密制造服务，品类覆盖互动儿童立体书、高端艺术画册、宗教出版物、带复杂书口印刷的成人畅销读物、礼品套装，以及拓展中的奢侈品包装业务。",
      start: "准备项目简报",
      work: "查看产品形态",
    },
    home: {
      manifesto: {
        eyebrow: "宣言",
        title: "每一次成功，都始于一个 Dream。",
        body: "在梦彩印刷，我们坚信，每一本卓越的书籍，都始于以信任、精准与诚意构建的合作。真正有野心的出版项目，既需要严谨的制造纪律，也需要一个愿意认真沟通、提前解决问题的团队。",
      },
      narrative: {
        eyebrow: "工厂故事",
        title: "24,000 平方米制造园区，为复杂图书而建。",
        body: "我们坐落于深圳大鹏厂区，搭载享誉全球的德国海德堡印刷技术、先进书口印刷设备，以及定制化自动装配生产线。无论是为成人畅销读物制作复杂书口喷绘、打造精品艺术画册与宗教出版物，还是制作精巧的 3D 立体书、礼品套装与奢侈品包装项目，我们都围绕全球化规模下的稳定品质来规划生产。",
      },
      showcase: {
        eyebrow: "影像展示",
        title: "油墨、双手与运转中的机器。",
      },
      capabilities: {
        eyebrow: "制造能力",
        title: "德国自动化，与人的纸艺手感。",
        body: "5 条定制自动装配线、海德堡单张纸印刷机与 24-48 小时白样流程，会在复杂纸艺结构拖慢量产前先把瓶颈拆解。",
      },
      work: {
        eyebrow: "产品形态",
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
      eyebrow: "公司",
      title: "一家仍在前进的家族印刷公司。",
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
      wellbeingEyebrow: "工厂文化",
      wellbeingTitle: "善意为本，福祉为先，坚守极致工艺。",
      wellbeingBody:
        "世界级的产品，由被珍视、状态饱满的人创造。自 2000 年成立以来，梦彩始终秉持以人为本的工厂文化，让每一位匠人、机台操作员与客服人员，都能从每一本书中获得成就感。每天集体热午餐后，全厂会调暗灯光，开启传统的 1 小时午休。保障团队充分休息，才能让下一班次的生产安全、现场专注与质检精度始终在线。",
      partnersTitle: "满足高要求客户的资质与能力。",
      briefTitle: "新项目，请先发一份简报。",
      briefBody: "请附上产品形态、数量、时间计划和目标市场。前台团队会转给合适的负责人。",
    },
    capabilities: {
      eyebrow: "制造能力",
      title: "精密海德堡印刷、先进书口印刷与自动化纸艺工程。",
      intro: "印刷机队、定制自动化、书口印刷、后道、产品产能、白样和供应链选项都集中在这里。",
      factoryEyebrow: "工厂智慧",
      factoryTitle: "足够灵活，也足够有规模。",
      factoryBody:
        "Dream Colour 的优势不是更大的仓库，而是自动化、手工经验、改造工具和懂复杂结构书的生产团队结合在一起。",
      scaleEyebrow: "规模",
      scaleTitle: "为复杂工艺而生：精密海德堡印刷机与先进书口印刷技术。",
      scaleBody:
        "我们的生产设备以德国海德堡八色机 XL-106-8P 为核心，并由五色与四色海德堡印刷机共同支撑，每月可生产超过 1500 万张高精度印张，服务高要求出版和包装项目。",
      pressFleet: "海德堡印刷机队",
      assemblyEyebrow: "定制自动化",
      assemblyTitle: "效率基因：定制自动化如何破解生产瓶颈。",
      assemblyBody:
        "多数海外印刷厂高度依赖缓慢的手工组装来制作互动类、创意类与立体书籍，不仅拖慢工期，结构品质也容易参差不齐。梦彩选择了不同路径：我们围绕复杂纸艺结构，对自动装配、上胶、定位和送纸生产线进行定制化改装，让可重复结构比单纯手工装配更快、更稳定。",
      speedEyebrow: "速度被设计进流程",
      speedTitle: "定制自动化，在生产瓶颈形成前就把它移除。",
      speedBody:
        "通过在 5 条专业装配线上实现复杂折页、上胶与定位工序的自动化，我们在大幅提升生产速度的同时，也保障互动书、创意书与立体书所需要的结构品质一致性。",
      edgeEyebrow: "高级后道",
      edgeTitle: "面向畅销书、典藏版与宗教出版物的先进书口印刷。",
      edgeBody:
        "为满足美国成人畅销读物、奇幻典藏版与宗教出版物的特种需求，梦彩预留自动化专业书口后道路径，可在闭合书籍切口上实现喷绘、烫金与多色图案印刷。2025 年设备计划列出的喷边产能为每天 3,000 本。",
      sourceMachineList: "设备数据来自 Dream Colour 机器清单。",
      equipmentFleet: {
        eyebrow: "设备舰队",
        title: "展示完整生产链路，而不只是印刷机。",
        body: "从印前、海德堡印刷、模切、表面后道、装订、包装到定制装配，设备清单展示复杂纸艺产品如何在一个连贯的工厂系统中推进。",
        machinesLabel: "本组设备",
        selectedLabel: "当前设备",
        sourcePrefix: "机器清单页码",
        filters: {
          All: "全部",
          Prepress: "印前",
          Printing: "印刷",
          Cutting: "模切",
          Finishing: "后道",
          Binding: "装订",
          Packaging: "包装",
          Assembly: "装配",
        },
      },
      mediaFrame: "生产影像框架",
      productCapacityNote: "产品产能沿用 2026 公司资料；设备级产能单独来自机器清单。",
      capacity: "月产能",
      npd: "新品开发",
      npdTitle: "以天为单位推进新品开发。",
      npdBody:
        "在量产开始前，效率就已融入我们的工作流程。专属打样实验室配备 7 位资深样书匠人与 2 位高级纸艺工程师，可在 24 至 48 小时内完成实体结构打样与白样制作，帮助北美与欧洲出版客户节省关键前期筹备时间。",
      investment: "设备投入",
      investmentTitle: "持续更新的近期设备。",
      availability: "咨询当前产能",
    },
    portfolio: {
      eyebrow: "产品形态",
      title: "帮助项目简报更清楚的产品形态。",
      intro:
        "板纸书、盒装套装、组件、图画书、奢侈书套、定制包装、降临节日历和益智套装。私密项目仍然保密，这里展示可用于简报参考的公开形态范围。",
      formatIndex: "参考索引",
      moreNames: "更多公开形态参考。",
    },
    people: {
      eyebrow: "团队协作",
      title: "接住项目简报的团队。",
      intro:
        "这里展示领导者、区域协作方式、CSR 支持和团队文化，让复杂图书项目从一开始就能被清楚交接。",
      teamExplorer: {
        eyebrow: "团队",
        title: "154 位成员，共同围绕一本复杂的书。",
        body: "浏览领导者、区域协作桌、CSR 支持、工程、白样制作和工厂手艺背后的人。",
        dragHint: "拖拽浏览",
        teamCountLabel: "团队",
        territoryCountLabel: "区域协作桌",
        filters: {
          all: "全部",
          location: "区域",
          leadership: "领导层",
        },
        regions: {
          USA: "美国",
          Europe: "欧洲",
          Australia: "澳大利亚",
          "China & Asia": "中国与亚洲",
          Factory: "工厂",
        },
      },
      profileShowcase: {
        eyebrow: "领导层与区域协作",
        title: "当项目简报进入真实讨论时，由这些人接住。",
        body: "领导层定义生产文化，区域负责人先把出版客户的问题理清，再把工程、样品和生产团队带入项目。",
        territoryEyebrow: "区域负责人",
        territoryTitle: "四个区域桌，服务全球出版团队。",
        leadershipLabel: "领导层",
        globalRegion: "全球",
        cardHint: "点击查看资料",
        viewAllProfiles: "查看全部",
        allProfilesEyebrow: "全部人物",
        allProfilesTitle: "六位负责人，一套清晰交接节奏。",
        allProfilesBody:
          "在同一侧栏中浏览领导层与区域负责人。点击任一人物即可继续展开详细资料，不会离开当前团队页面。",
        closeAllProfiles: "关闭全部",
        openProfile: "打开人物资料",
        closeProfile: "关闭",
        profileLabel: "人物介绍",
        detailsLabel: "工作重点",
      },
      mapEyebrow: "区域分流",
      mapTitle: "四个区域，一次清晰交接。",
      galleryEyebrow: "团队氛围",
      galleryTitle: "艺术肖像，而不是证件照。",
      galleryBody: "这些图片定义团队页的气质：温暖光线、自然表情，以及真实工作的人的质感。",
      profileEyebrow: "区域协作",
      profileTitle: "先发一份清晰简报，后续由合适团队承接。",
      contactBody: "每个区域卡片说明项目问题如何分流、哪些信息最有帮助，以及工厂团队如何加入沟通。",
      territoryEyebrow: "全球区域协作桌",
      territoryTitle: "区域负责人，与专属 CSR 支持团队。",
      territoryBody:
        "每个区域桌都由负责人和客户服务代表共同支持，让海外出版团队在复杂生产决策中始终清楚、安心、有回应。",
      leadLabel: "区域负责人",
      csrLabel: "CSR 团队",
      supportLabel: "客户支持方式",
      craftEyebrow: "工厂文化与手艺",
      craftTitle: "休息充分的人，做出更敏锐的书。",
      craftBody:
        "工厂文化建立在关心、共同日常和熟练手艺之上。保护午餐、午休和社区感的同一种温度，也支撑样品室为客户快速回答结构问题。",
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
    malaysia: {
      eyebrow: "马来西亚制造合作伙伴",
      title: "供应链韧性：中马制造合作布局。",
      body: "Dream Colour 的主要制造基础仍位于深圳大鹏，同时将马来西亚定位为服务出版客户的合作生产路径，适合需要中国大陆以外区域化选择的项目。这个模式强调供应链弹性、区域化生产选项，以及与大鹏工程和检验团队保持协同的质量管理。",
      points: [
        "大鹏厂区仍是工程规划与生产管理核心",
        "马来西亚作为补充区域生产选择，不替代既有产能表述",
        "具体项目路径、质检节点与合规证明按简报逐项确认",
      ],
      mediaLabel: "马来西亚设施与生产空间",
    },
    contactPage: {
      eyebrow: "项目简报",
      title: "准备项目简报。",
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
  pressFleetTotal: {
    label: "精准印张 / 月",
    note: "来自海德堡 8 色、5 色和 4 色单张纸印刷机队的合计设备产能。",
  },
  homepageFlagshipMetrics: {
    "24,000+": {
      label: "平方米大鹏厂区",
      note: "服务印刷、手工工艺、装配和检验的洁净制造园区。",
    },
    "15.4M+": {
      label: "精准印张 / 月",
      note: "来自海德堡 8 色、5 色和 4 色印刷机队的设备级产能。",
    },
    "25+": {
      label: "年工艺经验",
      note: "自 2000 年起延续的家族经营纸艺工程与制造经验。",
    },
  },
  homepageShowcaseFrames: {
    "ink-rollers": {
      title: "CMYK 油墨与海德堡滚筒",
      body: "用于呈现饱满油墨、滚筒运动和印刷机队精度的电影感特写空间。",
    },
    "artisan-hands": {
      title: "资深工匠的双手",
      body: "用于纸艺工程师打开立体书、测试折叠结构并在暖光下检查机构的工艺画面。",
    },
    "automated-line": {
      title: "自动装配线运动",
      body: "用于展示上胶、定位和板纸书装配线高速运转的横向长画幅。",
    },
  },
  heidelbergPressFleet: {
    "xl-106-8p": {
      role: "旗舰 8 色精准印刷机，服务高色彩出版印张和高要求插画作品。",
    },
    "xl-105-5l": {
      role: "支持上光的 5 色单张纸生产，适合高级图书和包装项目。",
    },
    "cx-102-4": {
      role: "服务复单出版、专单增长和稳定印张输出的 4 色产能。",
    },
  },
  automatedAssemblyLines: {
    "hm-600e": {
      process: "自动上胶与定位",
      role: "面向重复性板纸书装配任务的高速定位和上胶产线。",
    },
    "hm-850a": {
      process: "自动送纸与上胶",
      role: "为长形互动结构提供送纸和上胶支持。",
    },
    "fsj-850": {
      process: "自动送纸与上胶",
      role: "服务复杂组件和超大结构的大幅面送纸与上胶产线。",
    },
    "hm-650a": {
      process: "自动送纸与上胶",
      role: "为需要稳定重复定位的纸艺结构提供补充送纸产能。",
    },
    "jy-d-yjj": {
      process: "自动大上胶",
      role: "支持书加包装和特殊纸艺装配的大幅面上胶能力。",
    },
  },
  equipmentFleetGroups: {
    prepress: {
      category: "印前",
      title: "印前制版、打样与纸样检查",
      body: "CTP 制版、湿打样和纸样输出，让颜色、版式和拼版问题在进入印刷前就被看见。",
    },
    printing: {
      category: "印刷",
      title: "海德堡单张纸印刷机队",
      body: "海德堡 8 色、5 色和 4 色印刷机组成高速印刷骨干，服务插画图书、包装印张和复单出版项目。",
    },
    "die-cutting": {
      category: "模切",
      title: "模切与印张准备",
      body: "自动模切和高速切纸能力支持异形页面、开窗结构、包装组件和干净的印张准备。",
    },
    "surface-finishing": {
      category: "表面后道",
      title: "表面后道与覆膜",
      body: "UV、覆膜、局部 UV 和裱卡设备，为进入装配前的材料提供保护性表面和触感后道选择。",
    },
    "board-book-binding": {
      category: "板纸书 / 装订",
      title: "板纸书与跨页装订",
      body: "跨页装订、封面装订和切纸产线支持板纸书、异形结构书和多跨页结构。",
    },
    folding: {
      category: "折页",
      title: "海德堡折页线",
      body: "4 台海德堡轮转折页机负责书帖和组件折页，为锁线、装订和最终装配做准备。",
    },
    sewing: {
      category: "锁线",
      title: "锁线装订",
      body: "Aster 和 HX 锁线设备为精装书、艺术画册和长期使用的出版项目提供牢固书芯。",
    },
    "perfect-binding": {
      category: "胶装",
      title: "胶装与三面刀裁切",
      body: "Martini 胶装和三面刀裁切，将干净的书芯装订与最终尺寸精度连接起来。",
    },
    "case-hardcover": {
      category: "书壳 / 精装",
      title: "书壳制作与精装装订",
      body: "书壳机和精装装订设备支持精装书、咖啡桌书、宗教出版物和书加包装项目。",
    },
    packaging: {
      category: "包装",
      title: "纸箱、糊盒与封箱",
      body: "纸箱、糊盒和封箱设备支持书加包装、零售套装和出口包装后的交付准备。",
    },
    "custom-assembly": {
      category: "定制装配",
      title: "定制自动装配",
      body: "5 条改造装配线把重复上胶、送纸和定位步骤自动化，服务板纸书、异形结构书和纸艺组件。",
    },
  },
  edgePrintingFeatures: {
    sprayed: {
      title: "喷边",
      body: "面向成人大众畅销书、幻想文学版本和高级零售项目的受控喷边生产。",
    },
    gilded: {
      title: "镀金与金属边",
      body: "适合收藏版、宗教出版物和礼品型图书的高级书口后道路径。",
    },
    illustrated: {
      title: "多色书口图案",
      body: "设计型书口图案可以让闭合书芯成为封面体验的一部分。",
    },
  },
  advancedEquipmentFeatures: {
    "edge-printing": {
      eyebrow: "高级喷边",
      title: "为特别版提供喷边、金属边和图案书口。",
      body: "为满足成人畅销读物、奇幻典藏版与宗教出版物需求，Dream Colour 预留自动化专业书口后道路径，可在闭合书籍切口上实现喷绘、烫金与多色图案印刷。2025 年设备计划列出的喷边产能为每天 3,000 本。",
      statLabel: "2025 投资计划列出的喷边产能",
    },
    "hardcover-lines": {
      eyebrow: "精装与书壳",
      title: "自动书壳和精装装订路径。",
      body: "书壳机、精装装订设备和三面刀裁切支持高级精装、咖啡桌书、宗教出版物和书加包装项目。",
      statLabel: "机器清单中的精装装订月产能",
    },
    "clean-campus": {
      eyebrow: "洁净厂区规模",
      title: "24,000 平方米厂区服务合规型生产。",
      body: "洁净通道、检验节点和有序生产区域，支撑高要求国际出版客户，也为后续机械拍摄预留展示基础。",
      statLabel: "大鹏新区厂房",
    },
  },
  prototypingStats: {
    "24-48h": {
      label: "工作白样目标",
      note: "定制结构 mock-up 可以在量产决策锁定前快速推进。",
    },
    "7": {
      label: "资深样品师",
      note: "熟练样品师在紧张排期下测量、裁切、折叠并手工装订早期结构。",
    },
    "2": {
      label: "资深纸艺工程师",
      note: "纸艺工程师会评审刀线、机关、材料风险和生产可行性。",
    },
  },
  craftFeatures: {
    "dummy-room": {
      title: "样品室跑在生产前面。",
      body: "7 位熟练样品师和 2 位纸艺工程师会快速把概念变成实体白样，帮助客户在进入产线前看见风险。",
    },
    "midday-rest": {
      title: "休息也是质量控制的一部分。",
      body: "共享热午餐之后，午休传统让操作员、检验员和办公室团队在下午班前真正恢复。",
    },
    "human-handoff": {
      title: "善意沟通让复杂工作保持稳定。",
      body: "CSR、工程师和生产负责人会让问题保持可见，让海外出版客户在紧张排期中仍然感到被支持。",
    },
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
    "Luxury Slipcases": "奢侈书套",
    "Custom Packaging": "定制包装",
    "Advent Calendars": "降临节日历",
    "Puzzle & Game Sets": "益智套装",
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
    "Luxury slipcases": "奢侈滑套",
    "Custom packaging": "定制包装",
    "Advent calendars": "降临节日历",
    "Puzzle and game sets": "益智与游戏套装",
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
    "Luxury slipcases": "面向特别版、收藏套装和高价值零售展示的高级书套项目。",
    "Custom packaging": "天地盒、展示结构和书加包装系统，会作为一个完整成品统一评审。",
    "Advent calendars": "结合纸艺工程、包装控制和礼品展示的多门季节性产品形态。",
    "Puzzle and game sets": "围绕耐用组件和清晰装配计划构建的图书、拼图、卡片和活动套装。",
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
    "Luxury slipcases": "奢侈滑套",
    "Custom packaging": "定制包装",
    "Advent calendars": "降临节日历",
    "Puzzle and game sets": "益智与游戏套装",
    "Coffee table art books": "咖啡桌艺术书",
    "Religious editions": "宗教出版物",
    "Sprayed-edge trade titles": "喷边大众贸易书",
    "Gift sets": "礼品套装",
  },
  leadershipStories: {
    albert: {
      role: "创始人",
      paragraphs: [
        "Albert Chan 于 2000 年从零开始建立 Dream Colour，先从认真照顾一个个小项目做起，再慢慢找到普通印刷厂常常说“不”的地方。",
        "他的承诺至今仍然很实际：把耐心手艺、定制设备和善良的工厂文化结合起来，让有野心的书从想法走到成品时不失去灵魂。",
      ],
      details: [
        "围绕实际解决问题建立公司，而不是围绕仪式感。",
        "选择复杂工艺、定制设备和新的高端出版类别作为差异化方向。",
        "形成了重视耐心、温和、技术好奇心，以及女性在领导、CSR 和检验团队中发挥力量的文化。",
      ],
    },
    snowy: {
      role: "副总裁",
      paragraphs: [
        "作为全球重型印刷行业中为数不多的女性高管之一，Snowy Peng 兼具战略严谨性、共情沟通能力与绝不妥协的品控标准，带领 Dream Colour 进入下一阶段。",
        "她倡导包容、以人为本的工厂文化，将德国精密工程技术与温暖、高效的合作理念结合起来，让全球出版客户能够更有信心地推进复杂项目。",
      ],
      details: [
        "与 Albert 共同参与客户、生产和团队决策。",
        "在办公室与生产团队之间推动包容、以家庭感为先的工厂文化。",
        "让品控从早期简报、生产检查到最终交付都保持清晰可见。",
      ],
    },
  },
  territoryDesks: {
    us: {
      region: "美国",
      leadRole: "美国销售负责人",
      csrTeam: "美国 CSR 团队",
      summary:
        "凭借对北美出版行业的深刻洞察与高效沟通能力，Christin Patterson 是连接出版客户与工厂工程师的创意与战略桥梁。",
      support: "美国区域桌让交期、零售要求、安全测试、外箱包装和季节性复单项目保持清楚可见。",
      personal: "工作之余，Christin 热爱绘画，钻研现代视觉设计，也留意那些家庭会反复翻阅的图书。",
    },
    europe: {
      region: "欧洲",
      leadRole: "欧洲区域负责人",
      csrTeam: "欧洲 CSR 团队",
      summary: "Elise 会围绕语言版本、共用组件、纸张选择和认证需求整理英国与欧洲项目简报。",
      support: "欧洲区域桌会在早期合并出版、材料和文件问题，让报价能反映完整项目要求。",
      personal: "她喜欢触感书、样品室里安静的讨论，以及那些让复杂版本看起来轻松的小细节。",
    },
    australia: {
      region: "澳大利亚",
      leadRole: "澳大利亚区域负责人",
      csrTeam: "澳大利亚 CSR 团队",
      summary: "Luca 会把澳洲和太平洋地区项目转化成考虑运输节奏的排期、样品节点和清晰包装决策。",
      support: "澳大利亚区域桌从一开始就同步紧凑形态、特殊后道、港口要求和最终交付窗口。",
      personal: "Luca 喜欢干净的白样、浓咖啡，以及能让下一步决策更容易的生产记录。",
    },
    china: {
      region: "中国与亚洲",
      leadRole: "中国与亚洲区域负责人",
      csrTeam: "中国 CSR 协调桌",
      summary: "Mia 会在简报进入结构、治具和装配阶段后，保持工厂、工程和生产沟通紧密。",
      support: "中国区域桌协调纸艺工程、白样制作、看色、生产计划和最终质检节点。",
      personal: "她喜欢材料样张、精准手工样，以及一个困难机关终于顺畅运作的时刻。",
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
  teamRoles: {
    Founder: "创始人",
    "Vice President": "副总裁",
    "USA Sales Executive": "美国销售负责人",
    "Europe Territory Lead": "欧洲区域负责人",
    "Australia Territory Lead": "澳大利亚区域负责人",
    "China & Asia Territory Lead": "中国与亚洲区域负责人",
    "Publishing Account Lead": "出版客户负责人",
    "CSR Coordinator": "CSR 协调员",
    "Retail Compliance Planner": "零售合规计划员",
    "Seasonal Program Manager": "季节性项目经理",
    "Packaging Handoff Lead": "包装交接负责人",
    "Production Schedule Partner": "生产排期伙伴",
    "Language Edition Coordinator": "语言版本协调员",
    "Certification Desk Lead": "认证文件负责人",
    "Material Sourcing Partner": "材料采购伙伴",
    "European CSR Coordinator": "欧洲 CSR 协调员",
    "Paper Substitution Planner": "纸基材料替代计划员",
    "Co-Edition Planner": "联合版本计划员",
    "Pacific Production Coordinator": "太平洋生产协调员",
    "Freight Planning Lead": "货运计划负责人",
    "Sample Approval Coordinator": "样品确认协调员",
    "Special Finishing Planner": "特殊后道计划员",
    "Packing Review Lead": "包装评审负责人",
    "CSR Partner": "CSR 伙伴",
    "Paper Engineering Coordinator": "纸艺工程协调员",
    "Press Check Coordinator": "看色协调员",
    "Factory Planning Lead": "工厂计划负责人",
    "QC Checkpoint Lead": "质检节点负责人",
    "Assembly Liaison": "装配沟通人",
    "Tooling Coordinator": "治具协调员",
    "Master Dummy Maker": "资深样品师",
    "Paper Engineer": "纸艺工程师",
    "Press Operator": "印刷机操作员",
    "Assembly Line Lead": "装配线负责人",
    "Finishing Specialist": "后道工艺专员",
    "Quality Inspector": "质检员",
    "Hand Assembly Lead": "手工装配负责人",
    "Sample Room Coordinator": "样品室协调员",
    "Operations Director": "运营总监",
    "Production Director": "生产总监",
    "Quality Director": "质量总监",
    "People & Culture Lead": "人才与文化负责人",
    "Engineering Lead": "工程负责人",
    "Client Service Director": "客户服务总监",
  },
  teamRegions: {
    Global: "全球",
    USA: "美国",
    Europe: "欧洲",
    Australia: "澳大利亚",
    "China & Asia": "中国与亚洲",
    Factory: "工厂",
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
    "Luxury slipcases": "奢侈滑套",
    "Custom packaging": "定制包装",
    "Advent calendars": "降临节日历",
    "Puzzle and game sets": "益智与游戏套装",
    "Coffee table art books": "咖啡桌艺术书",
    "Religious editions": "宗教出版物",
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
