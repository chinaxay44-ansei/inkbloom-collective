# Dream Colour Printing 网站内容提取

提取时间：2026-07-07  
提取范围：当前本地工作区源码中的公开页面、全站导航、页脚、错误页、重定向页和 sitemap。  
说明：本文档用于集中审阅文案与页面信息结构，不代表线上环境已经同步部署。

## 公开路由

- `/`：首页
- `/about`：About / 公司
- `/capabilities`：Manufacturing / 制造能力
- `/portfolio`：Formats / 产品形态
- `/people`：Team / 团队协作
- `/contact`：Project Brief / 项目简报
- `/sustainability`：301 重定向到 `/capabilities#sustainability`
- `/future-markets`：301 重定向到 `/capabilities#future-markets`
- `/sitemap.xml`：输出上述 6 个公开页面的 sitemap

## 本轮新资料落地摘要

以下内容为当前版本新增或重排的重点：

- 全站导航重命名为 `Home / About / Manufacturing / Formats / Team / Project Brief`，中文为 `首页 / 公司 / 制造能力 / 产品形态 / 团队协作 / 项目简报`，现有 URL 不变。
- `/capabilities` 新增 Heidelberg 设备舰队：XL-106-8P 8C、XL-105-5+L 5C、CX-102-4 4C，合计 `15.4M+ precision sheets / month`。
- `/capabilities` 新增 Equipment Fleet / 设备舰队模块：从 machine list PDF 提取设备图片，系统展示印前、印刷、模切、后道、装订、包装与定制装配设备。
- `/capabilities` 新增 5 条自动装配线：HM-600E、HM-850A、FSJ-850、HM-650A、JY-D-YJJ。
- `/capabilities` 新增 Advanced finishing：sprayed/gilded/illustrated edges、3,000/day spray-edge、hardback binding、24,000 sqm clean facility。
- `/` 首页 hero 改为 “Master paper craft meets high-speed German automation.” / “匠心纸艺，邂逅德国高速自动化。”，并保留 24,000+ / 15.4M+ / 25+ 三个旗舰指标与 cinematic showcase。
- `/about` 新增 “Kindness first, well-being before speed, craft without compromise.”，突出 2000 年以来的人本文化、集体热午餐、1 小时午休与质检专注度。
- `/capabilities` 产品月产能继续沿用 2026 company deck；设备级产能单独来自 machine list PDF。
- `/people` 在 hero 后保留 Koto-style team explorer，并以同尺寸人物卡、查看全部面板和右侧详情抽屉组织 Leadership 与 Global territory desks。
- `/people` 区域负责人补入 Christin Patterson、Elise Laurent、Luca Marino、Mia Chen，并配套 CSR desk 文案。
- `/portfolio` 网格改为宽松间距，并新增 Luxury Slipcases、Custom Packaging、Advent Calendars、Puzzle & Game Sets。
- `/capabilities` 承载 Malaysia manufacturing partner 区域，表述为中国大陆以外的补充制造选项。
- `/capabilities` 现在同时承载 Sustainability 与 Future formats 锚点；相关内容从 `/about` 移入，不删除。
- `/contact` 产品类型补充奢侈滑套、定制包装、降临节日历、益智与游戏套装、咖啡桌艺术书和宗教出版物。

## 全站框架

### 默认 SEO 与结构化数据

默认 meta：

- Title：Dream Colour Printing — Custom children's book manufacturing
- Description：Dream Colour Printing manufactures children's books, board books, novelty formats, packaging and complex finishing for international publishing partners.
- Author：Dream Colour Printing
- OG site name：Dream Colour
- OG type：website
- Twitter card：summary_large_image
- Theme color：#0A0A0A

JSON-LD：

- Type：Organization
- Name：Dream Colour Printing
- URL：站点根路径绝对 URL
- Description：Custom book manufacturing for children's books, board books, novelty formats, packaging and complex finishing.
- Address street：Dapeng New District, Shenzhen, Guangdong, China
- Address locality：Shenzhen
- Address region：Guangdong
- Address country：CN

### Header

品牌显示：

- Logo alt：Dream Colour logo
- 品牌文字：Dream Colour
- 副品牌文字：Printing

导航：

| English | 中文 | 路由 |
| --- | --- | --- |
| Home | 首页 | `/` |
| About | 公司 | `/about` |
| Manufacturing | 制造能力 | `/capabilities` |
| Formats | 产品形态 | `/portfolio` |
| Team | 团队协作 | `/people` |
| Project Brief | 项目简报 | `/contact` |

语言切换：

- Label：Language / 语言
- English：EN
- Chinese：中文
- Mobile menu aria label：Toggle menu / 打开菜单

### Footer

联系入口：

- English：Project Brief / Start with a project brief. / Prepare a brief
- 中文：项目简报 / 从项目简报开始。 / 准备简报
- 链接：`/contact`

Explore：

- English：Home, About, Manufacturing, Formats, Team
- 中文：首页、公司、制造能力、产品形态、团队协作

Reach us：

- English：
  - Dream Colour Printing
  - Dapeng New District, Shenzhen
  - Guangdong, China
- 中文：
  - Dream Colour Printing
  - 中国广东省深圳市
  - 大鹏新区

Compliance：

- Disney Certification / ISO 9001 / ISO 14001 / SEDEX / BSCI

Copyright：

- `© {year} Dream Colour Printing`

### Loader

- Aria label English：Loading Dream Colour
- Aria label 中文：Dream Colour 加载中
- 视觉内容来自 `public/entry-loader/first-visit.mp4`

### 404

- English：— Error 404 / Page not found. / That page has been moved or removed. Return to the main site. / Back to home
- 中文：— 404 错误 / 页面不存在。 / 该页面可能已移动或删除，请返回主站。 / 返回首页

### Error Boundary

- English：— Something went wrong / This page did not load. / Try again / Go home
- 中文：— 出现错误 / 页面未能加载。 / 重试 / 返回首页

## 首页 `/`

SEO：

- Title：Dream Colour Printing — Children's book manufacturing in Guangdong
- Description：Dream Colour Printing manufactures children's books, novelty formats, paper engineering, special finishing and packaging for international publishing teams.
- OG title：Dream Colour Printing
- OG description：Children's book manufacturing, paper engineering, special binding and finishing in Guangdong.

### Hero

English：

- Eyebrow：Dream Colour Printing · Guangdong
- Title：Master paper craft meets high-speed German automation.
- Body：Precision manufacturing for global publishing teams, from interactive children's pop-ups and fine art coffee-table books to religious editions, adult bestsellers with complex edge printing, gift sets, and growing luxury packaging programs.
- CTA：Prepare project brief
- Secondary CTA：View formats

中文：

- Eyebrow：Dream Colour Printing · 广东
- Title：匠心纸艺，邂逅德国高速自动化。
- Body：为全球出版团队提供精密制造服务，品类覆盖互动儿童立体书、高端艺术画册、宗教出版物、带复杂书口印刷的成人畅销读物、礼品套装，以及拓展中的奢侈品包装业务。
- CTA：准备项目简报
- Secondary CTA：查看产品形态

### Manifesto

English：

- Eyebrow：Manifesto
- Title：Every success starts with a Dream.
- Body：At Dream Colour Printing, every extraordinary book begins with a partnership built on trust, precision and sincerity before it reaches the pressroom.

中文：

- Eyebrow：宣言
- Title：每一次成功，都始于一个 Dream。
- Body：在梦彩印刷，我们坚信，每一本卓越的书籍，都始于以信任、精准与诚意构建的合作。

### Homepage Scroll Story

结构与交互：

- 桌面端为连续滚动叙事：左侧 sticky 文案区随滚动在 3 个章节间切换，右侧大幅媒体/数据卡片纵向推进。
- 移动端为 3 张纵向章节卡，保留相同信息，不使用复杂 sticky 动效。
- 3 个章节：Factory story、Manufacturing、Materials。

#### Chapter 1：Factory Story

English：

- Eyebrow：Factory story
- Title：A 24,000 sqm manufacturing campus built for complex books.
- Body：From our Dapeng campus, Dream Colour combines globally respected German Heidelberg printing, advanced edge-printing investment and custom-rigged automated assembly lines. Whether the brief is a complex sprayed-edge adult bestseller, a fine art coffee-table book, a religious edition, an intricate 3D pop-up, a gift set or a luxury packaging program, the work is planned for consistent quality at global production scale.

中文：

- Eyebrow：工厂故事
- Title：24,000 平方米制造园区，为复杂图书而建。
- Body：我们坐落于深圳大鹏厂区，搭载享誉全球的德国海德堡印刷技术、先进书口印刷设备，以及定制化自动装配生产线。无论是为成人畅销读物制作复杂书口喷绘、打造精品艺术画册与宗教出版物，还是制作精巧的 3D 立体书、礼品套装与奢侈品包装项目，我们都围绕全球化规模下的稳定品质来规划生产。

Flagship metrics：

| Value | English | 中文 |
| --- | --- | --- |
| 24,000+ | sqm Dapeng campus | 平方米大鹏厂区 |
| 15.4M+ | precision sheets / month | 精准印张 / 月 |
| 25+ | years of craft | 年工艺经验 |

#### Chapter 2：Manufacturing

English：

- Eyebrow：Manufacturing
- Title：German automation, human paper craft.
- Body：Five custom assembly lines, Heidelberg sheet-fed presses and a 24-48 hour white-dummy workflow help the team remove production bottlenecks before they slow a complex paper structure.
- Link：View manufacturing

中文：

- Eyebrow：制造能力
- Title：德国自动化，与人的纸艺手感。
- Body：5 条定制自动装配线、海德堡单张纸印刷机与 24-48 小时白样流程，会在复杂纸艺结构拖慢量产前先把瓶颈拆解。
- Link：查看制造能力

Homepage press scale stat：

- English：15.4M+ / precision sheets / month / Combined equipment capacity from the Heidelberg 8C, 5C and 4C sheet-fed press fleet.
- 中文：15.4M+ / 精准印张 / 月 / 来自海德堡 8 色、5 色和 4 色单张纸印刷机队的合计设备产能。

Capacity rows shown in scroll story：

| English | 中文 | Capacity |
| --- | --- | --- |
| Saddle stitch | 骑马钉 | 2.2m copies / month |
| Limpbound | 软精装 | 2.0m copies / month |
| Board books | 板纸书 | 1.8m copies / month |
| Casebound | 精装书 | 1.2m copies / month |
| Novelty books | 异形结构书 | 1.0m copies / month |
| Boxsets | 盒装套装 | 0.9m copies / month |

NPD points shown in scroll story：

| English | 中文 |
| --- | --- |
| 1-2 days for mock-ups | mock-up 1-2 天 |
| 3-5 days for normal dummies | 普通白样 3-5 天 |
| 5-7 days for novelty dummies | 异形结构白样 5-7 天 |
| 7 skilled dummy workers | 7 名熟练样品师 |
| 2 professional paper engineers | 2 名专业纸艺工程师 |

#### Chapter 3：Materials

English：

- Eyebrow：Materials
- Title：Practical alternatives, not decoration.

中文：

- Eyebrow：材料
- Title：实用替代，而非装饰。

Ideas shown in scroll story：

| English | 中文 |
| --- | --- |
| Substituting plastic with card or paper-based materials | 用卡纸或纸基材料替代塑料 |
| Foil and embossing used as tactile alternatives | 用烫金和压凸作为触感替代 |
| Coloured corrugated materials as alternatives to rubber and plush | 用彩色瓦楞材料替代橡胶和毛绒 |
| Organic materials such as flax for tactile grain | 用亚麻等有机材料呈现触感纹理 |

Certifications shown on image block：

- Disney Certification / ISO 9001 / ISO 14001 / SEDEX / BSCI / Costco / GSV

### Cinematic Showcase

| English title | 中文标题 |
| --- | --- |
| CMYK ink and Heidelberg rollers | CMYK 油墨与海德堡滚筒 |
| Master artisan hands | 资深工匠的双手 |
| Automated assembly line motion | 自动装配线运动 |

### Company Facts

| Value | English label | English note | 中文标签 | 中文说明 |
| --- | --- | --- | --- | --- |
| 2000 | Established | Family-owned international printing solutions provider. | 创立 | 家族经营的国际化印刷解决方案供应商。 |
| 24,000 sqm | Facility | Current Dapeng New District site, moved in 2022. | 厂房 | 现位于大鹏新区，2022 年迁入。 |
| 350-400 | Seasonal staff | Staffing varies with production seasonality. | 季节性员工 | 人员规模会随生产淡旺季变化。 |
| <4 years | Average equipment age | A modern children-book manufacturing facility for conventional and hand assembly. | 设备平均年限 | 面向常规生产与手工装配的现代儿童图书制造工厂。 |

### Product Formats Preview

English：

- Eyebrow：Product formats
- Title：Real formats.
- Link：All work

中文：

- Eyebrow：产品形态
- Title：真实产品形态。
- Link：全部产品形态

Carousel items use the same selected work list as `/portfolio` and link to `/portfolio`.

### Partners Preview

English：

- Eyebrow：Partners
- Title：Built for demanding publishing teams.

中文：

- Eyebrow：合作伙伴
- Title：服务高要求的出版团队。

Partner logo names：

Walker Books, Scholastic, Lion Hudson, Penguin Random House, Houghton, Insight Editions, Little Tiger Group, Quarto Group, Pavilion, Bonnier, Macmillan, Priddy Books, YoYo Books, Weldon Owen Publishing, North Parade Publishing, Lake Press, New Frontier Publishing, Moody Publishers, mama makes books, Liontree, Kregel Publications, Kids Books, Indigo Jamm, I Seek Creative, Elephant Book Company, Editions Auzou, Chouette Publishing, Bayard, Award Publications, Hachette Book Group, Clever Publishing.

### Map Reveal

- Section aria label English：Dream Colour Guangdong map
- Section aria label 中文：Dream Colour 广东地图
- Image aria label English：Satellite map near Dream Colour Printing in Dapeng, Shenzhen
- Image aria label 中文：Dream Colour Printing 深圳大鹏附近卫星地图

### Project Brief CTA

English：

- Eyebrow：Project Brief
- Title：Send the brief. We will route it to the right team.
- Location：Dapeng New District, Shenzhen, Guangdong, China
- Link：Prepare project brief

中文：

- Eyebrow：项目简报
- Title：发送项目简报，我们会转给合适团队。
- Location：中国广东省深圳市大鹏新区
- Link：准备项目简报

## About `/about`

SEO：

- Title：About — Dream Colour Printing
- Description：Dream Colour Printing is a family-owned Guangdong printing company founded in 2000, with certified production, factory culture and trusted publishing partnerships.
- OG description：Company story, family ownership, Dapeng campus culture, certifications and publishing partner trust at Dream Colour Printing.

### Page Hero

English：

- Eyebrow：About
- Title：A family-owned printing company, still in motion.
- Intro：Dream Colour Printing is an international printing solutions provider in Guangdong, China. It was established in 2000 as a family-owned business.

中文：

- Eyebrow：公司
- Title：一家仍在前进的家族印刷公司。
- Intro：Dream Colour Printing 是位于中国广东的国际化印刷解决方案供应商，2000 年创立，为家族经营企业。

### Focus

English：

- Eyebrow：Focus
- Title：Children's books, board books, novelty formats and paper packaging.
- Body：The old factory strength is still the core: board books, book-plus products, touch-and-feel, pop-ups, wipe-clean, sound modules, limpbound, casebound, saddle stitch and Wire-O work.
- Link：View production scope

中文：

- Eyebrow：聚焦
- Title：儿童图书、板纸书、异形结构书与纸品包装。
- Body：工厂的核心优势仍然集中在板纸书、书加产品、触摸书、立体书、擦写书、声音模块、软精装、精装、骑马钉和 Wire-O 装订。
- Link：查看生产范围

### Company Facts

同首页 Company Facts。

### Factory Culture And Well-Being

English：

- Eyebrow：Factory culture
- Title：Kindness first, well-being before speed, craft without compromise.
- Body：World-class products are created by people who feel valued, rested and ready. Since 2000, Dream Colour has cultivated a people-first factory culture where artisans, machine operators and customer support teams can take pride in every book they help make. After the daily communal hot lunch, the lights dim across the workshop for a traditional one-hour midday rest. Protecting that pause keeps the next shift safer, calmer and sharper for the inspection work that complex books demand.

中文：

- Eyebrow：工厂文化
- Title：善意为本，福祉为先，坚守极致工艺。
- Body：世界级的产品，由被珍视、状态饱满的人创造。自 2000 年成立以来，梦彩始终秉持以人为本的工厂文化，让每一位匠人、机台操作员与客服人员，都能从每一本书中获得成就感。每天集体热午餐后，全厂会调暗灯光，开启传统的 1 小时午休。保障团队充分休息，才能让下一班次的生产安全、现场专注与质检精度始终在线。

### Partners

English：

- Eyebrow：Partners
- Title：Qualified for demanding clients.

中文：

- Eyebrow：合作伙伴
- Title：满足高要求客户的资质与能力。

使用同首页 Partner logo names。

### Brief CTA

English：

- Title：For new briefs, use one line.
- Body：Send the format, quantity, schedule and market. The reception team will route it to the right person.
- Link：Prepare project brief

中文：

- Title：新项目，请先发一份简报。
- Body：请附上产品形态、数量、时间计划和目标市场。前台团队会转给合适的负责人。
- Link：准备项目简报

## Manufacturing `/capabilities`

SEO：

- Title：Manufacturing — Dream Colour Printing
- Description：Dream Colour Printing manufacturing covers Heidelberg press capacity, custom assembly lines, edge printing, binding, finishing, packaging, NPD, sustainability and Malaysia partner options.
- OG description：Heidelberg press fleet, five custom assembly lines, monthly capacity, white dummies, finishing, packaging, sustainability proof and regional manufacturing options.

### Page Hero

English：

- Eyebrow：Manufacturing
- Title：Precision Heidelberg printing, advanced edge work and automated paper engineering.
- Intro：Press fleets, custom automation, edge printing, finishing, product capacity, white dummies and supply-chain options sit together here.

中文：

- Eyebrow：制造能力
- Title：精密海德堡印刷、先进书口印刷与自动化纸艺工程。
- Intro：印刷机队、定制自动化、书口印刷、后道、产品产能、白样和供应链选项都集中在这里。

### Scale And Heidelberg Press Fleet

English：

- Eyebrow：Scale
- Title：Built for complex craft: precision Heidelberg presses and advanced edge printing.
- Body：The production floor is anchored by the German Heidelberg XL-106-8P 8-colour press, supported by 5-colour and 4-colour Heidelberg presses. Together they provide more than 15 million high-precision sheets of monthly equipment capacity for demanding publishing and packaging programs.
- Total：15.4M+ precision sheets / month
- Source note：Equipment data from Dream Colour machine list.

中文：

- Eyebrow：规模
- Title：为复杂工艺而生：精密海德堡印刷机与先进书口印刷技术。
- Body：我们的生产设备以德国海德堡八色机 XL-106-8P 为核心，并由五色与四色海德堡印刷机共同支撑，每月可生产超过 1500 万张高精度印张，服务高要求出版和包装项目。
- Total：15.4M+ 精准印张 / 月
- Source note：设备数据来自 Dream Colour 机器清单。

Heidelberg fleet：

| Press | Model | Speed | Monthly capacity | Role / 中文说明 |
| --- | --- | --- | --- | --- |
| Heidelberg 8C | XL-106-8P | 12K sheets/h | 6.6M sheets/month | Flagship 8-colour precision press for high-colour publishing sheets. / 旗舰 8 色精准印刷机，服务高色彩出版印张。 |
| Heidelberg 5C | XL-105-5+L | 10K sheets/h | 4.8M sheets/month | Five-colour sheet-fed production with coating support. / 支持上光的 5 色单张纸生产。 |
| Heidelberg 4C | CX-102-4 | 8K sheets/h | 4.0M sheets/month | Four-colour capacity for repeat publishing runs. / 服务复单出版和稳定印张输出的 4 色产能。 |

### Equipment Fleet

English：

- Eyebrow：Equipment fleet
- Title：The full production chain, not only the presses.
- Body：From prepress and Heidelberg printing to die cutting, surface finishing, binding, packaging and custom assembly, the equipment list shows how complex paper products move through a connected factory system.
- Source note：Equipment data and images are taken from `Dream Colour Printing machine list(1).pdf`.
- Interaction：Horizontal filter tabs show All, Prepress, Printing, Cutting, Finishing, Binding, Packaging and Assembly. Selecting a machine updates the large equipment image, model, source page and specification panel.

中文：

- Eyebrow：设备舰队
- Title：展示完整生产链路，而不只是印刷机。
- Body：从印前、海德堡印刷、模切、表面后道、装订、包装到定制装配，设备清单展示复杂纸艺产品如何在一个连贯的工厂系统中推进。
- Source note：设备数据和图片来自 `Dream Colour Printing machine list(1).pdf`。
- Interaction：横向筛选项包括全部、印前、印刷、模切、后道、装订、包装和装配。点击设备行会更新左侧大图、型号、PDF 来源页码和规格信息。

Equipment fleet groups：

| Group | Filter | Key machines shown | PDF pages |
| --- | --- | --- | --- |
| Prepress control and proofing / 印前制版、打样与纸样检查 | Prepress / 印前 | CTP Trendsetter 800AL, Kodak 800AL, Epson P8080 wet proof printer | p.4 |
| Heidelberg sheet-fed press fleet / 海德堡单张纸印刷机队 | Printing / 印刷 | Heidelberg XL-106-8P, XL-105-5+L, CX-102-4 | p.5 |
| Die cutting and sheet preparation / 模切与印张准备 | Cutting / 模切 | MK1050E, MK1020E, POLAR 137 PLUS | p.6 |
| Surface finishing and lamination / 表面后道与覆膜 | Finishing / 后道 | UV1200, ZDFN-1000AY, Spot UV | p.7 |
| Board-book and spread binding / 板纸书与跨页装订 | Binding / 装订 | MODEL12, JY-YS-AUTO-2, AT3 | p.8-p.9 |
| Heidelberg folding lines / 海德堡折页线 | Binding / 装订 | Heidelberg Rotary KHC78 folding machines | p.10 |
| Section sewing / 锁线装订 | Binding / 装订 | Aster 220SA, HX220 | p.11 |
| Perfect binding and trimming / 胶装与三面刀裁切 | Binding / 装订 | Martini 3006, Martini 3670 three-knife trimmer | p.12 |
| Case making and hardcover binding / 书壳制作与精装装订 | Binding / 装订 | HY-DE-55 case machines, HX680 hardback binding | p.13-p.14 |
| Packaging, cartons and box gluing / 纸箱、糊盒与封箱 | Packaging / 包装 | Q_DYL 01, YJA-700, CFZ-6050/7550 | p.16-p.19 |
| Custom automated assembly / 定制自动装配 | Assembly / 装配 | HM-600E, HM-850A, FSJ-850, HM-650A, JY-D-YJJ | p.18 |

### Custom Automated Assembly Lines

English：

- Eyebrow：Custom automation
- Title：Efficiency by design: custom automation that breaks production bottlenecks.
- Body：Dream Colour takes a different route from factories that rely mainly on slow manual assembly. Internal engineering know-how is used to adapt automated cementing, locating and paper-feeding lines around complex board-book and novelty structures so repeat folds, glue placement and positioning can move faster while staying consistent.

中文：

- Eyebrow：定制自动化
- Title：效率基因：定制自动化如何破解生产瓶颈。
- Body：多数海外印刷厂高度依赖缓慢的手工组装来制作互动类、创意类与立体书籍，不仅拖慢工期，结构品质也容易参差不齐。梦彩选择了不同路径：我们围绕复杂纸艺结构，对自动装配、上胶、定位和送纸生产线进行定制化改装，让可重复结构比单纯手工装配更快、更稳定。

Assembly lines：

| Line | Model | Process | Speed | Monthly capacity |
| --- | --- | --- | --- | --- |
| Line 1 | HM-600E | Auto cementing & locating / 自动上胶与定位 | 1,500 copies/h | 363K copies/month |
| Line 2 | HM-850A | Auto paper feeding & cementing / 自动送纸与上胶 | 1,300 copies/h | 330K copies/month |
| Line 3 | FSJ-850 | Auto paper feeding & cementing / 自动送纸与上胶 | 400 copies/h | 116K copies/month |
| Line 4 | HM-650A | Auto paper feeding & cementing / 自动送纸与上胶 | 380 copies/h | 112K copies/month |
| Line 5 | JY-D-YJJ | Auto big gluing / 自动大上胶 | 350 copies/h | 106K copies/month |

Speed feature：

- English title：Custom automation removes bottlenecks before they reach production.
- English body：On five specialized assembly lines, complex folding, gluing and locating steps can be translated into repeatable automated motion. That raises production speed while protecting the structural consistency that interactive, novelty and pop-up books need.
- 中文标题：定制自动化，在生产瓶颈形成前就把它移除。
- 中文正文：通过在 5 条专业装配线上实现复杂折页、上胶与定位工序的自动化，我们在大幅提升生产速度的同时，也保障互动书、创意书与立体书所需要的结构品质一致性。

### Advanced Finishing And Hardcover Capability

English：

- Eyebrow：Advanced finishing
- Title：Advanced edge printing for bestsellers, collector editions and religious publishing.
- Body：To serve demand from adult bestsellers, fantasy collector editions and religious publishing, Dream Colour prepares automated edge-finishing paths for sprayed, gilded and multi-colour illustrated effects on closed book blocks, with spray-edge capacity listed at 3,000 books per day.

中文：

- Eyebrow：高级后道
- Title：面向畅销书、典藏版与宗教出版物的先进书口印刷。
- Body：为满足美国成人畅销读物、奇幻典藏版与宗教出版物的特种需求，梦彩预留自动化专业书口后道路径，可在闭合书籍切口上实现喷绘、烫金与多色图案印刷。2025 年设备计划列出的喷边产能为每天 3,000 本。

Advanced feature cards：

| Feature | Stat | English | 中文 |
| --- | --- | --- | --- |
| Advanced edge printing | 3,000/day | Sprayed, gilded and multi-colour illustrated edges for adult bestsellers, collector editions and religious publishing. | 面向成人畅销书、典藏版与宗教出版物的喷绘、烫金与多色图案书口。 |
| Hardcover and case work | 1.2M/month | Automated case-making and hardback binding paths. | 自动书壳和精装装订路径。 |
| Clean facility scale | 24,000 sqm | A 24,000 sqm campus prepared for compliance-led production. | 24,000 平方米厂区服务合规型生产。 |

Edge printing items：

- Sprayed edges / 喷边
- Gilded and metallic edges / 镀金与金属边
- Multi-colour edge designs / 多色书口图案

### Monthly Capacity

| English | 中文 | Capacity |
| --- | --- | --- |
| Saddle stitch | 骑马钉 | 2.2m copies / month |
| Limpbound | 软精装 | 2.0m copies / month |
| Board books | 板纸书 | 1.8m copies / month |
| Casebound | 精装书 | 1.2m copies / month |
| Novelty books | 异形结构书 | 1.0m copies / month |
| Boxsets | 盒装套装 | 0.9m copies / month |
| Wire-O & spiral | Wire-O 与螺旋装 | 0.8m copies / month |
| Flash cards | 闪卡 | 0.6m copies / month |

### Production Scope Cards

| English title | English body | 中文标题 | 中文正文 |
| --- | --- | --- | --- |
| Publishing | Board books, novelty formats, pop-ups, lift-flaps, touch-and-feel, sound modules, limpbound, casebound and saddle-stitched books. | 出版产品 | 板纸书、异形结构、立体书、翻翻页、触摸书、声音模块、软精装、精装和骑马钉图书。 |
| Samples | Structural dummies and printed samples supported by in-house paper engineers, dummy makers and cross-department production review. | 样品 | 由内部纸艺工程师、样品师和跨部门生产评审支持结构白样与印刷样。 |
| Printing | Heidelberg sheet-fed presses, current four-colour investment, press scan cameras and production quality control. | 印刷 | 海德堡单张纸印刷机、当前四色设备投入、印刷扫描摄像和生产质量控制。 |
| Binding | Board book binding, novelty book lines, section-sewn, saddle stitch, paperback, Wire-O and spiral. | 装订 | 板纸书装订、异形书产线、锁线、骑马钉、平装、Wire-O 和螺旋装。 |
| Finishing | Foil, emboss, deboss, spot UV, spray edge, touch-and-feel application and material substitution ideas. | 后道 | 烫金、压凸、压凹、局部 UV、喷边、触摸材料应用和材料替代方案。 |
| Packaging | Rigid boxes, slipcases, display shelves, paper boxes and product-plus-book sets. | 包装 | 天地盒、书套、展示架、纸盒以及书加产品套装。 |

### NPD

English：

- Eyebrow：NPD
- Title：New product development, measured in days.
- Body：Efficiency is built into the workflow before mass production begins. A dedicated prototyping lab with seven master dummy artisans and two senior paper engineers can complete physical structure dummies and white samples in 24 to 48 hours, helping North American and European publishing teams save critical early preparation time.

中文：

- Eyebrow：新品开发
- Title：以天为单位推进新品开发。
- Body：在量产开始前，效率就已融入我们的工作流程。专属打样实验室配备 7 位资深样书匠人与 2 位高级纸艺工程师，可在 24 至 48 小时内完成实体结构打样与白样制作，帮助北美与欧洲出版客户节省关键前期筹备时间。

NPD points 同首页 NPD points。

Prototype stats：

| Value | English | 中文 |
| --- | --- | --- |
| 24-48h | working white dummy target | 工作白样目标 |
| 7 | master dummy artisans | 资深样品师 |
| 2 | senior paper engineers | 资深纸艺工程师 |

### Malaysia Manufacturing Partner

English：

- Eyebrow：Malaysia manufacturing partner
- Title：Supply-chain resilience: a China-Malaysia manufacturing cooperation model.
- Body：Dream Colour's main manufacturing base remains in Shenzhen Dapeng, with Malaysia positioned as a partner route for publishers who need production choices outside mainland China. The model is framed around supply-chain resilience, regional production options and quality alignment with the Dapeng engineering and inspection team.
- Point：Main engineering and planning anchor remains the Dapeng campus.
- Point：Malaysia is presented as an additional regional production choice, not a replacement claim.
- Point：Project routing, quality checks and compliance evidence are confirmed brief by brief.
- Media label：Malaysia facility and production floor
- Second media label：Compliance

中文：

- Eyebrow：马来西亚制造合作伙伴
- Title：供应链韧性：中马制造合作布局。
- Body：Dream Colour 的主要制造基础仍位于深圳大鹏，同时将马来西亚定位为服务出版客户的合作生产路径，适合需要中国大陆以外区域化选择的项目。这个模式强调供应链弹性、区域化生产选项，以及与大鹏工程和检验团队保持协同的质量管理。
- Point：大鹏厂区仍是工程规划与生产管理核心
- Point：马来西亚作为补充区域生产选择，不替代既有产能表述
- Point：具体项目路径、质检节点与合规证明按简报逐项确认
- Media label：马来西亚设施与生产空间
- Second media label：合规

### Sustainability Anchor `/capabilities#sustainability`

English：

- Eyebrow：Sustainability
- Title：Certifications first. Claims second.
- Intro：The public site emphasizes environmental responsibility, quality systems, recycling and certified production. Project-specific proof should be confirmed at quotation.
- Certifications label：Certifications
- Proof 1：The old site lists ISO 9001:2015 and ISO 14001:2015, recycling of production leftovers, solar energy and continuous ink systems.
- Proof 2：For each title, confirm paper, finishing, packing and certification requirements before quoting.

中文：

- Eyebrow：可持续
- Title：先看认证，再谈声明。
- Intro：旧官网强调环保责任、质量体系、回收和认证生产。具体项目的证明文件应在报价阶段确认。
- Certifications label：认证
- Proof 1：旧官网列出 ISO 9001:2015、ISO 14001:2015、生产余料回收、太阳能和连续供墨系统。
- Proof 2：每一本书都应在报价前确认纸张、后道、包装和认证要求。

Certifications list：

- Disney Certification
- ISO 9001
- ISO 14001
- SEDEX
- BSCI
- Costco
- GSV
- Walmart
- Dollar Tree

### Future Formats Anchor `/capabilities#future-markets`

English：

- Eyebrow：Future formats
- Title：New ideas, still made from paper first.
- Intro：The 2026 deck points toward value-added books, interactive formats and practical material substitution.
- Smart ideas label：Smart ideas
- Directions label：Product directions
- Image alt：Dream Colour samples and mock-ups

中文：

- Eyebrow：未来形态
- Title：新想法，仍以纸为先。
- Intro：2026 公司资料指向高附加值图书、互动形态和实用材料替代。
- Smart ideas label：智能想法
- Directions label：产品方向
- Image alt：Dream Colour 样品与 mock-up

Smart ideas：

| English | 中文 |
| --- | --- |
| Substituting plastic with card or paper-based materials | 用卡纸或纸基材料替代塑料 |
| Foil and embossing used as tactile alternatives | 用烫金和压凸作为触感替代 |
| Coloured corrugated materials as alternatives to rubber and plush | 用彩色瓦楞材料替代橡胶和毛绒 |
| Organic materials such as flax for tactile grain | 用亚麻等有机材料呈现触感纹理 |
| Corner binding and fold-out formats | 角装订与折页展开结构 |
| Embossing and spot UV used to mimic fabric, nets and embroidery | 用压凸和局部 UV 模拟织物、网面和刺绣效果 |

Future directions：

| English title | English body | 中文标题 | 中文正文 |
| --- | --- | --- | --- |
| Interactive game books | Reusable cling stickers, dice, cards, puzzles and activity-led book formats. | 互动游戏书 | 可重复使用的静电贴、骰子、卡片、拼图和活动型图书形态。 |
| Glow and scratch effects | Glow paste, scratch-off panels and reveal mechanics for play-led titles. | 夜光与刮刮效果 | 夜光浆、刮刮膜和揭示机制，用于以玩乐为核心的标题。 |
| Sound and audio modules | Custom audio formats and module-led products where sound is part of the story. | 声音与音频模块 | 当声音成为故事一部分时，提供定制音频形态和模块产品。 |
| Miniaturisation | Smaller formats, multi-set programs and deluxe small editions with special finishes. | 小型化 | 更小规格、多套装项目和带特殊后道的精致小开本版本。 |

### Investment

English：

- Eyebrow：Investment
- Title：Recent equipment, kept current.
- CTA：Ask about current availability

中文：

- Eyebrow：设备投入
- Title：持续更新的近期设备。
- CTA：咨询当前产能

Investment lines：

| English | 中文 |
| --- | --- |
| 2024: automatic deboss/emboss, auto-gluing, touch-and-feel application, section-sewn, saddle stitch, paperback binding, novelty binding and spot UV. | 2024：自动压凹/压凸、自动上胶、触摸材料应用、锁线、骑马钉、平装装订、异形装订和局部 UV。 |
| 2025: 4C Heidelberg Speed Master, foil stamping, section-sewn, novelty board book line, spray-edge, Walmart and Dollar Tree certifications. | 2025：四色海德堡 Speed Master、烫金、锁线、异形板纸书产线、喷边，以及 Walmart 和 Dollar Tree 认证。 |
| 2026: continued investment in experienced product engineers and mono-order press growth. | 2026：持续投入经验丰富的产品工程师，并提升专单印刷能力。 |

## Formats `/portfolio`

SEO：

- Title：Formats — Dream Colour Printing
- Description：Brief-ready Dream Colour Printing product formats across board books, novelty books, components, boxsets, picture books, slipcases, packaging and paper-led ideas.
- OG description：Public product format references for shaping a Dream Colour Printing project brief.

### Page Hero

English：

- Eyebrow：Formats
- Title：Product formats for a clearer brief.
- Intro：Board books, boxsets, components, picture books, luxury slipcases, custom packaging, advent calendars and puzzle sets. Private titles stay private; use these public format references to shape the brief.

中文：

- Eyebrow：产品形态
- Title：帮助项目简报更清楚的产品形态。
- Intro：板纸书、盒装套装、组件、图画书、奢侈书套、定制包装、降临节日历和益智套装。私密项目仍然保密，这里展示可用于简报参考的公开形态范围。

Grid：

- 产品卡片使用宽松间距，不再用紧贴的 `gap-px` 网格。

### Filters

| English | 中文 |
| --- | --- |
| All | 全部 |
| Board Books | 板纸书 |
| Boxsets | 盒装套装 |
| Components | 组件 |
| Picture Books | 图画书 |
| Luxury Slipcases | 奢侈书套 |
| Custom Packaging | 定制包装 |
| Advent Calendars | 降临节日历 |
| Puzzle & Game Sets | 益智套装 |

### Selected Work Cards

每张作品卡链接到 `/contact?format={English title}`，卡片动作文案为 `Use in brief / 用于简报`。

| English title | Category | English description | 中文标题 | 中文分类 | 中文描述 |
| --- | --- | --- | --- | --- | --- |
| Normal books with die-cuts | Picture Books | Picture-book production with die-cut pages and controlled finishing. | 带模切的普通图书 | 图画书 | 带模切页面和受控后道的图画书生产。 |
| Novelty books | Board Books | Engineered board-book structures for interactive children's formats. | 异形结构书 | 板纸书 | 面向互动儿童图书形态的工程化板纸书结构。 |
| Pop-up books | Board Books | Hand-assembled pop-up spreads with structure-led production review. | 立体书 | 板纸书 | 以结构评审为核心的手工装配立体书跨页。 |
| Slider books | Board Books | Moving paper mechanisms built around smooth repeatable interaction. | 滑轨书 | 板纸书 | 围绕顺畅、稳定互动设计的纸质滑动机构。 |
| Sound module books | Board Books | Board-book formats prepared for sound modules and component assembly. | 声音模块书 | 板纸书 | 为声音模块和组件装配预留生产路径的板纸书。 |
| Tabbed books | Board Books | Tabbed board books requiring accurate cutting, binding and durability checks. | 标签书 | 板纸书 | 需要精准模切、装订和耐用性检查的标签板纸书。 |
| Touch&feel books | Board Books | Tactile material applications reviewed with safety and bonding in mind. | 触摸书 | 板纸书 | 结合安全性和粘合表现评审的触感材料应用。 |
| Wheel books | Board Books | Rotating paper components aligned for clean movement and assembly. | 转盘书 | 板纸书 | 用于干净转动和装配一致性的纸质旋转组件。 |
| Boxset | Boxsets | Book-plus packaging formats with coordinated print and packing review. | 盒装套装 | 盒装套装 | 将图书与包装一起评审的书加产品套装。 |
| Sound Modules | Components | Component-led projects where audio hardware becomes part of the product plan. | 声音模块 | 组件 | 当音频硬件成为产品计划一部分时的组件型项目。 |
| Luxury slipcases | Luxury Slipcases | Premium slipcase programs for special editions, collector sets and high-value retail presentation. | 奢侈滑套 | 奢侈书套 | 面向特别版、收藏套装和高价值零售展示的高级书套项目。 |
| Custom packaging | Custom Packaging | Rigid boxes, display structures and book-plus-packaging systems reviewed as one finished product. | 定制包装 | 定制包装 | 天地盒、展示结构和书加包装系统，会作为一个完整成品统一评审。 |
| Advent calendars | Advent Calendars | Multi-door seasonal formats that combine paper engineering, packing control and gift-led presentation. | 降临节日历 | 降临节日历 | 结合纸艺工程、包装控制和礼品展示的多门季节性产品形态。 |
| Puzzle and game sets | Puzzle & Game Sets | Book, puzzle, card and activity sets built around durable components and clear assembly planning. | 益智与游戏套装 | 益智套装 | 围绕耐用组件和清晰装配计划构建的图书、拼图、卡片和活动套装。 |

### Format Index

English：

- Eyebrow：Reference index
- Title：More public format references.
- CTA：Request a private deck

中文：

- Eyebrow：参考索引
- Title：更多公开形态参考。
- CTA：索取内部资料

Format names：

| English | 中文 |
| --- | --- |
| Normal books with die-cuts | 带模切的普通图书 |
| Novelty books | 异形结构书 |
| Pop-up books | 立体书 |
| Slider books | 滑轨书 |
| Sound module books | 声音模块书 |
| Tabbed books | 标签书 |
| Touch&feel books | 触摸书 |
| Wheel books | 转盘书 |
| Botton&Lid | 天地盖 |
| Display shelf | 展示架 |
| Slipcase | 书套 |
| Different pens | 不同笔类 |
| Plush & Embroidery | 毛绒与刺绣 |
| Sound Modules | 声音模块 |
| Stickers | 贴纸 |
| Book with inserts | 带插入件的图书 |
| Cased limpbound books | 软精装套壳书 |
| Chinese binding | 中式装订 |
| Colouring books | 涂色书 |
| Puzzles | 拼图 |
| Wire-O & Spiral | Wire-O 与螺旋装 |
| Luxury slipcases | 奢侈滑套 |
| Custom packaging | 定制包装 |
| Advent calendars | 降临节日历 |
| Puzzle and game sets | 益智与游戏套装 |
| Coffee table art books | 咖啡桌艺术书 |
| Religious editions | 宗教出版物 |
| Sprayed-edge trade titles | 喷边大众贸易书 |
| Gift sets | 礼品套装 |

## Team `/people`

SEO：

- Title：Team — Dream Colour Printing
- Description：Meet Dream Colour Printing's leadership, global territory desks, CSR support teams, regional handoff model, factory culture and skilled dummy makers.
- OG description：Leadership, regional publishing support, CSR desks, factory culture and practical paper craft at Dream Colour.

### Page Hero

English：

- Eyebrow：Team
- Title：The team that carries the brief.
- Intro：Meet the leadership, regional handoff model, CSR support and team culture that keep complex book projects moving clearly.

中文：

- Eyebrow：团队协作
- Title：接住项目简报的团队。
- Intro：这里展示领导者、区域协作方式、CSR 支持和团队文化，让复杂图书项目从一开始就能被清楚交接。

Current page structure：

- Team explorer / 团队星图
- Leadership and territory profile showcase / 领导层与区域人物介绍
- Factory culture & craft / 工厂文化与手艺

### Team Explorer

English：

- Eyebrow：The team
- Title：154 people around one production culture.
- Body：Browse the people behind leadership, territory desks, CSR support, engineering, dummy making and factory craft.
- Side labels：Team (154) / (4) Territory desks
- Filters：All / Location / Leadership
- Location filters：USA / Europe / Australia / China & Asia
- Interaction：Hover, focus or click a name to update the central portrait card; desktop pointer drag moves the name cloud.

中文：

- Eyebrow：团队
- Title：154 位成员，共同围绕一本复杂的书。
- Body：浏览领导者、区域协作桌、CSR 支持、工程、白样制作和工厂手艺背后的人。
- Side labels：团队 (154) / (4) 区域协作桌
- Filters：全部 / 区域 / 领导层
- Location filters：美国 / 欧洲 / 澳大利亚 / 中国与亚洲
- Interaction：悬停、聚焦或点击姓名会更新中央人物卡；桌面端可拖拽姓名云。

Data policy：

- Uses Dream Colour owned portrait assets only.
- Does not use Koto imagery, Koto names or Koto copy.
- Generated display names do not expose private emails, phones or direct contacts.

### Leadership And Territory Profile Showcase

English：

- Eyebrow：Leadership and territory desks
- Title：People to open when the brief gets real.
- Body：The leadership team sets the production culture. Regional leads keep publishing questions clear before engineering, sampling and production teams join the work.
- Territory eyebrow：Regional leads
- Territory title：Four desks for global publishing teams.
- Interaction：The main page shows four equal news-style profile cards: Albert Chan, Snowy Peng, Christin Patterson and Elise Laurent. Cards show image, region/category, name and role only. The View all control opens a right-side all-profiles panel with all six people. Clicking a main card, or a person inside the all-profiles panel, opens a second right-side profile drawer with the full details. Desktop opening adds a slow slide, slight left-page compression, dimming and blur; mobile uses full-width layered panels.

中文：

- Eyebrow：领导层与区域协作
- Title：当项目简报进入真实讨论时，由这些人接住。
- Body：领导层定义生产文化，区域负责人先把出版客户的问题理清，再把工程、样品和生产团队带入项目。
- Territory eyebrow：区域负责人
- Territory title：四个区域桌，服务全球出版团队。
- Interaction：主页面默认显示四张同尺寸新闻式人物卡：Albert Chan、Snowy Peng、Christin Patterson、Elise Laurent。卡片只显示图片、区域或类别、姓名和职位。“查看全部”会从右侧打开全部人物面板，显示六位人物。点击主页面卡片，或在全部人物面板内点击任一人物，会继续从右侧展开详细资料抽屉。桌面端打开时有较慢滑入、左侧页面轻微压缩、暗化和模糊；移动端使用全宽层叠面板。

Drawer labels：

- Open profile / 打开人物资料
- Close / 关闭
- View all / 查看全部
- All profiles / 全部人物
- Close all / 关闭全部
- Profile / 人物介绍
- Working notes / 工作重点
- CSR team / CSR 团队
- How they support clients / 客户支持方式

Profile cards：

| Person | Card type | Role | Default card details | Drawer content |
| --- | --- | --- | --- | --- |
| Albert Chan | Default card + all panel | Founder / 创始人 | Leadership / 领导层; Albert Chan; Founder / 创始人 | Founder story, second leadership paragraph, three working notes. |
| Snowy Peng | Default card + all panel | Vice President / 副总裁 | Leadership / 领导层; Snowy Peng; Vice President / 副总裁 | As one of the few women executives in global heavy printing, Snowy combines strategic rigor, empathetic communication and uncompromising quality standards; she connects German precision with a warm, people-first factory culture. / 作为全球重型印刷行业中为数不多的女性高管之一，Snowy 兼具战略严谨性、共情沟通能力与绝不妥协的品控标准，并将德国精密工程与温暖的人本工厂文化结合起来。 |
| Christin Patterson | Default card + all panel | USA Sales Executive / 美国销售负责人 | United States / 美国; Christin Patterson; role | With deep North American publishing insight and fast communication, Christin acts as a creative and strategic bridge between clients and factory engineers; away from work she loves painting and studies modern visual design. / 凭借对北美出版行业的深刻洞察与高效沟通能力，Christin 是连接出版客户与工厂工程师的创意与战略桥梁；工作之余，她热爱绘画并钻研现代视觉设计。 |
| Elise Laurent | Default card + all panel | Europe Territory Lead / 欧洲区域负责人 | Europe / 欧洲; Elise Laurent; role | Summary, Europe CSR desk / 欧洲 CSR 团队, Europe support text, personal note. |
| Luca Marino | All panel only | Australia Territory Lead / 澳大利亚区域负责人 | Australia / 澳大利亚; Luca Marino; role | Summary, Australia CSR desk / 澳大利亚 CSR 团队, Australia support text, personal note. |
| Mia Chen | All panel only | China & Asia Territory Lead / 中国与亚洲区域负责人 | China & Asia / 中国与亚洲; Mia Chen; role | Summary, China CSR coordination desk / 中国 CSR 协调桌, China support text, personal note. |

### Factory Culture & Craft

English：

- Eyebrow：Factory culture & craft
- Title：Well-rested people make sharper books.
- Body：The factory culture is built around care, shared routines and skilled hands. The same warmth that protects lunch, rest and community also supports the dummy room when clients need fast structural answers.

中文：

- Eyebrow：工厂文化与手艺
- Title：休息充分的人，做出更敏锐的书。
- Body：工厂文化建立在关心、共同日常和熟练手艺之上。保护午餐、午休和社区感的同一种温度，也支撑样品室为客户快速回答结构问题。

Craft stats：

| Value | English | 中文 |
| --- | --- | --- |
| 24-48h | working white dummy target | 工作白样目标 |
| 7 | master dummy artisans | 资深样品师 |
| 2 | senior paper engineers | 资深纸艺工程师 |

Craft features：

| English | 中文 |
| --- | --- |
| The dummy room runs ahead of production. | 样品室跑在生产前面。 |
| Rest is part of quality control. | 休息也是质量控制的一部分。 |
| Kind communication keeps complex work steady. | 善意沟通让复杂工作保持稳定。 |

### Culture

English：

- Eyebrow：A day at Dream Colour
- Title：Warm routines make difficult work easier.
- Intro：The culture is visible in small habits: proper rest, shared food, practical conversations and respect for the people who make complex books possible.

中文：

- Eyebrow：Dream Colour 的一天
- Title：温暖的日常，让困难的工作更容易完成。
- Intro：企业文化藏在小习惯里：真正的休息、一起吃饭、自然沟通，以及对完成复杂图书的人保持尊重。

Culture cards：

| English title | English body | 中文标题 | 中文正文 |
| --- | --- | --- | --- |
| A real pause in the middle of the day. | Lunch break is protected time. Rest chairs can fold down into beds, giving people a proper reset before the afternoon shift. | 一天中真正停下来的时间。 | 午休是被认真保护的时间。可放平的午休椅让员工能真正恢复，再进入下午的工作。 |
| Dinner, conversation, then back to craft. | Teams share food and talk naturally after work. It is ordinary, but it says a lot about how the company wants people to feel here. | 晚餐、交谈，然后回到手艺。 | 团队会一起吃饭、自然聊天。这些事情很日常，却说明公司希望人在这里感到怎样的关系。 |

### Regional Routing Map

English：

- Eyebrow：Regional routing
- Title：Four regions, one careful handoff.

中文：

- Eyebrow：区域分流
- Title：四个区域，一次清晰交接。

Map region labels：

| English | 中文 |
| --- | --- |
| United States | 美国 |
| Europe | 欧洲 |
| Australia | 澳大利亚 |
| China | 中国 |

### Team Atmosphere

English：

- Eyebrow：Team atmosphere
- Title：Artistic portraits, not ID photos.
- Body：These images set the tone for the team page: warm light, natural expressions and a human sense of work.

中文：

- Eyebrow：团队氛围
- Title：艺术肖像，而不是证件照。
- Body：这些图片定义团队页的气质：温暖光线、自然表情，以及真实工作的人的质感。

### Regional Handoff

English：

- Eyebrow：Regional handoff
- Title：Send one clear brief. The right team takes it from there.
- Body：Each region card explains how project questions are routed, what details help first, and how factory teams join the conversation.
- Labels：Focus / Handoff / Useful brief details
- CTA：Send project details

中文：

- Eyebrow：区域协作
- Title：先发一份清晰简报，后续由合适团队承接。
- Body：每个区域卡片说明项目问题如何分流、哪些信息最有帮助，以及工厂团队如何加入沟通。
- Labels：关注重点 / 交接方式 / 建议提供的信息
- CTA：发送项目详情

Region cards：

#### United States / 美国

English：

- Routing：Sales and CSR routing for US publishing teams.
- Focus：Schedules, retail requirements, safety testing, carton packing and repeat seasonal programs.
- Handoff：Briefs are reviewed for format, quantity and compliance needs before sample and costing questions move to production.
- Useful brief details：Target retail or school channel; Quantity breaks and delivery window; Testing, labeling and packing requirements.

中文：

- Routing：面向美国出版团队的销售与 CSR 分流。
- Focus：交期、零售要求、安全测试、外箱包装和季节性复单项目。
- Handoff：先按产品形态、数量和合规需求评审简报，再把样品和报价问题交给生产团队。
- 建议提供的信息：目标零售或学校渠道；数量阶梯和交付窗口；测试、标签和包装要求。

#### Europe / 欧洲

English：

- Routing：Project routing for UK and continental European publishers.
- Focus：Board books, novelty structures, paper substitution, certification documents and multi-language editions.
- Handoff：Publishing, material and documentation questions are grouped early so costing can reflect the full title requirement.
- Useful brief details：Language versions and shared components; Paper, board and finishing preferences; Certification or audit documents needed.

中文：

- Routing：面向英国与欧洲大陆出版客户的项目分流。
- Focus：板纸书、异形结构、纸基材料替代、认证文件和多语言版本。
- Handoff：出版、材料和文件需求会在早期合并评审，让报价能反映完整项目要求。
- 建议提供的信息：语言版本和共用组件；纸张、板材和后道偏好；需要的认证或审核文件。

#### Australia / 澳大利亚

English：

- Routing：Quote and production routing for Australia and Pacific partners.
- Focus：Freight-aware schedules, compact formats, special finishes and clear sample approval milestones.
- Handoff：Project notes are organized around sampling, shipping route, packing plan and final delivery timing.
- Useful brief details：Required sample date; Port or delivery destination; Packing format and carton limits.

中文：

- Routing：面向澳洲和太平洋地区伙伴的报价与生产分流。
- Focus：考虑运输节奏的排期、紧凑形态、特殊后道和清晰的样品确认节点。
- Handoff：项目记录会围绕打样、运输路线、包装方案和最终交付时间整理。
- 建议提供的信息：需要的样品日期；港口或交付目的地；包装方式和外箱限制。

#### China / 中国

English：

- Routing：Factory, engineering and production communication in China.
- Focus：Paper engineering, dummy making, tooling, production planning, press checks and final assembly.
- Handoff：Once the brief is clear, factory teams align structure, materials, equipment path and quality control checkpoints.
- Useful brief details：Trim size, page count and binding; Special components or mechanisms; Finishing, packing and QC concerns.

中文：

- Routing：面向工厂、工程和生产沟通的中国团队。
- Focus：纸艺工程、白样制作、治具、生产计划、看色和最终装配。
- Handoff：简报清楚后，工厂团队会同步结构、材料、设备路径和质量控制节点。
- 建议提供的信息：成品尺寸、页数和装订；特殊组件或机关；后道、包装和质检关注点。

## Project Brief `/contact`

SEO：

- Title：Project Brief — Dream Colour Printing
- Description：Prepare a printing brief for Dream Colour Printing with format, quantity, market, timeline, binding, finishing, packing and delivery details.
- OG description：Prepare a structured children's book manufacturing brief for Dream Colour Printing.

### Page Hero

English：

- Eyebrow：Project Brief
- Title：Prepare the project brief.
- Location：Dapeng New District, Shenzhen, Guangdong, China

中文：

- Eyebrow：项目简报
- Title：准备项目简报。
- Location：中国广东省深圳市大鹏新区

### Form

English：

- Section label：Project details
- Submit：Prepare brief

中文：

- Section label：项目详情
- Submit：整理简报

Fields：

| Field key | English label | English placeholder | 中文标签 | 中文 placeholder |
| --- | --- | --- | --- | --- |
| name | Name | Your name | 姓名 | 你的姓名 |
| company | Company | Publisher / studio | 公司 | 出版社 / 工作室 |
| email | Email | name@company.com | 邮箱 | name@company.com |
| market | Market | US, UK, EU, AU... | 市场 | 美国、英国、欧盟、澳洲等 |
| productType | Product type | Select one | 产品类型 | 请选择 |
| quantity | Quantity | Multiple quantities accepted | 数量 | 可填写多个数量区间 |
| timeline | Timeline | Sample date / ship date | 时间计划 | 打样日期 / 出货日期 |
| message | Message | Format, trim size, page count, binding, finishing, packing, delivery location and any certification needs. | 留言 | 产品形态、成品尺寸、页数、装订、后道、包装、交付地点和认证要求。 |

Product type options：

| English | 中文 |
| --- | --- |
| Board books | 板纸书 |
| Novelty books | 异形结构书 |
| Pop-up books | 立体书 |
| Touch & feel | 触摸书 |
| Sound module books | 声音模块书 |
| Boxsets | 盒装套装 |
| Luxury slipcases | 奢侈滑套 |
| Custom packaging | 定制包装 |
| Advent calendars | 降临节日历 |
| Puzzle and game sets | 益智与游戏套装 |
| Coffee table art books | 咖啡桌艺术书 |
| Religious editions | 宗教出版物 |
| Packaging | 包装 |
| Other | 其他 |

Validation errors：

| Field | English | 中文 |
| --- | --- | --- |
| name | Please add your name. | 请填写姓名。 |
| company | Please add your company. | 请填写公司名称。 |
| email | Please add a valid email. | 请填写有效邮箱。 |
| market | Please add your market. | 请填写目标市场。 |
| productType | Please choose a product type. | 请选择产品类型。 |
| quantity | Please add a quantity range. | 请填写数量范围。 |
| timeline | Please add a timeline. | 请填写时间计划。 |
| message | Please add a little more detail. | 请补充更多项目细节。 |

### URL Format Prefill

当作品页跳转到 `/contact?format={title}` 时，留言会预填：

- English：Reference format: {format}. Please add trim size, page count, binding, finishing, packing and delivery location.
- 中文：参考形态：{format}。请补充成品尺寸、页数、装订、后道、包装和交付地点。

### Draft Ready State

English：

- Label：Brief draft
- Title：Brief draft ready.
- Intro：Your project details are organized below so the next conversation can start with the right production context.
- Summary title：Prepared details
- Summary note：Copy this brief into your preferred email or procurement workflow when you are ready to contact the team.
- Button：Copy brief
- Button：Edit brief
- Button：Start another
- Copy success：Brief copied.
- Copy error：Copy failed. Please select and copy the summary manually.

中文：

- Label：项目简报
- Title：项目简报已整理。
- Intro：你的项目细节已整理如下，后续沟通可以直接从生产关键信息开始。
- Summary title：已整理信息
- Summary note：准备联系团队时，可以把这份简报复制到你的邮件或采购流程中。
- Button：复制简报
- Button：编辑简报
- Button：重新填写
- Copy success：简报已复制。
- Copy error：复制失败，请手动选择并复制摘要。

## Redirects

### `/sustainability`

- 行为：301 redirect
- 目标：`/capabilities#sustainability`
- 页面内容：无独立页面内容，实际展示 Manufacturing 页面中的 Sustainability anchor。

### `/future-markets`

- 行为：301 redirect
- 目标：`/capabilities#future-markets`
- 页面内容：无独立页面内容，实际展示 Manufacturing 页面中的 Future formats anchor。

## Sitemap `/sitemap.xml`

Sitemap 输出路径：

- `/`
- `/about`
- `/capabilities`
- `/portfolio`
- `/people`
- `/contact`

规则：

- `<loc>` 使用绝对 URL，由 `VITE_SITE_URL` 或当前 request origin 推导。
- `<changefreq>` 固定为 `monthly`。
- 首页 `<priority>` 为 `1.0`，其他页面为 `0.8`。
