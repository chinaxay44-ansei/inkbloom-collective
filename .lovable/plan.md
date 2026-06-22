## 目标

为 Dream Colour Printing 重做高端 B2B 官网。面向美/欧/澳出版商，建立信任、展示差异化能力、塑造艺术品牌感。8 个页面全部交付，英文单语，硬编码内容，所有图片用 AI 生成。

## 设计方向

**调性**：High-end editorial × Dark mode × Industrial lifestyle × 鲜艳点缀色。参考 Koto、&Walsh、Hey Studio。不做企业模板感、不做廉价彩虹。

**色彩**
- 背景：`#0A0A0A`（近黑）+ 局部 `#141414` 卡片
- 文本：`#F5F2EC`（暖白），次级 `#8A8680`
- 品牌 CMYK 强调色（用于墨滴、关键 hover、章节分隔）：
  - Cyan `#00B5E2`
  - Magenta `#E6007E`
  - Yellow `#FFD400`
  - Key（黑色 + 高光）
- 偶发暖色块：`#FF5A2C`（朱砂）、`#E8DCC4`（米色对比页）

**字体**（@fontsource，非 CDN）
- 显示标题：`Fraunces`（高对比衬线，editorial 感）
- 正文：`Inter`（中性、信息清晰）
- 强调短句/数字：`JetBrains Mono`（工业感点缀）

**版式**：12 列网格 + 大量留白 + 超大字号 hero 标题（clamp 至 ~10vw）+ 不对称布局 + 章节号 `01 / 08` 编辑式记号。

**动效**：GSAP + Framer Motion；滚动触发字符级文字进入、图片揭示遮罩、章节色带转场。不在每个元素加 hover。

## 信息架构（8 个路由）

```
/                  Home
/about             Our Story（Albert + Snowy + Day at Dream Colour）
/capabilities      Capabilities（含 Custom Machinery, Sourcing 子模块）
/portfolio         Work（按类别滤镜）
/people            Team（地图 + 艺术肖像网格）
/sustainability    Sustainability
/future-markets    Future Markets
/contact           Contact（含表单）
```

每个路由独立 `head()` meta（title / description / og）。根 `__root.tsx` 提供 sitewide 默认 + 持久导航 + 页脚。导航始终包含 CTA "Start a Project"。

## WebGL 墨水加载动画

首次访问 `/` 时全屏播放：
- 黑色背景 → 四颗 CMYK 墨滴从顶部落下
- 击中中心 → fluid simulation 飞溅扩散
- 墨水池旋转融合 → 收敛为 Dream Colour 字标
- 淡出进入 Hero

技术：基于 Pavel Dobryakov 的 WebGL fluid simulation 算法移植到 React 组件，封装在 `<InkIntro />`。
- 桌面：完整流体模拟
- 移动端 / `prefers-reduced-motion` / 重复访问（sessionStorage flag）：fallback 到 Canvas 2D 简化版（CMYK 圆点淡入合并）
- 始终提供 "Skip intro" 按钮（4s 后出现）
- 最大持续 6s，不阻塞 SEO（intro 用 `<div>` overlay，下方页面已渲染）

## 各页面内容大纲

**Home**：Ink intro → Hero（大字标语 "Colour, craft, and custom engineering for the world's most imaginative books." + 短副本 + 双 CTA）→ Brand manifesto（一段编辑式宣言）→ Featured work（3 张大图横向布局）→ Capabilities preview（6 块网格）→ People culture preview（午休文化照片 + 引文）→ Sustainability strip → Regional contacts → CTA。

**About**：Founder story（Albert，长文叙事 + 黑白肖像）→ Leadership（Snowy，等大模块强调女性领导）→ Logo origin → Day at Dream Colour（横向滚动时间线：午休椅、晚餐、车间）。

**Capabilities**：12 项能力网格 → Custom Machinery 深度模块（自改造机器叙事 + 视频循环 placeholder）→ Sourcing 模块 → Automation。

**Portfolio**：类别滤镜（Children's / Pop-up / Novelty / Board / Gift / Luxury Packaging / Coffee Table / Religious / Adult Trade）→ 画廊式 masonry → 点击进入大图 + 工艺细节。

**People**：世界地图（SVG，4 个 region pin：US / EU / AU / CN）→ 选中后显示该 region 的艺术肖像网格 → 卡片含姓名/职位/邮箱/简介/兴趣。无电话。

**Sustainability**：FSC、大豆油墨、可回收材料、负责任采购。文案标注 "pending verification"（避免夸大）。

**Future Markets**：愿景式排版，9 个未来品类大字铺陈 + 概念图。

**Contact**：总表单（Name, Company, Email, Country, Project Type, Quantity, Timeline, Sustainability reqs, Message）+ 四区域联系卡片。提交走 client-side validation，V1 仅 console.log + toast（后续接入邮件服务）。

## 技术实现

- TanStack Start（现有模板）+ Tailwind v4 + shadcn
- 在 `src/styles.css` 中定义全部 design tokens（OKLCH 转换上述 HEX）
- 字体：`bun add @fontsource/fraunces @fontsource/inter @fontsource/jetbrains-mono`，在 `src/main.tsx`（或 `__root.tsx`）import
- 动效：`bun add gsap framer-motion`
- WebGL：自实现 `<InkIntro />` 组件（约 400 行 GLSL + WebGL setup），fallback Canvas 版本
- 图片：用 imagegen 工具批量生成放入 `src/assets/`：
  - Hero 工艺特写 ×1（premium）
  - Albert 黑白艺术肖像 ×1（premium）
  - Snowy 黑白艺术肖像 ×1（premium）
  - Day at Dream Colour 场景 ×4（午休椅、共享晚餐、车间协作、办公室）
  - 团队肖像 ×8（4 区域各 2 人，艺术摄影风格）
  - Capabilities 工业特写 ×6（墨水、机器细节、装订、模切、纸张、自动化）
  - Portfolio 产品摄影 ×9（每类别 1 张，艺术级）
  - Sustainability 概念图 ×2
  - Future Markets 概念图 ×3
  - 共约 35 张图（standard quality 为主，关键 hero/portrait 用 premium）
- SEO：每路由 head meta + JSON-LD Organization in `__root.tsx` + sitemap.xml + robots.txt（允许全部）
- 性能：图片用 `<img loading="lazy">`，WebGL intro 仅首屏，移动端禁用

## 交付步骤

1. 安装依赖（字体、gsap、framer-motion）
2. 配置 design tokens 和全局样式
3. 批量生成 35 张图片到 `src/assets/`
4. 写 `__root.tsx`（导航 + 页脚 + 字体 + meta 基础）
5. 写 `<InkIntro />` WebGL 组件 + Canvas fallback
6. 实现 8 个路由页面（每页独立 head meta）
7. 写 sitemap.xml、robots.txt、Organization JSON-LD
8. 自检：build pass、首屏视觉、移动端基本响应

## 范围内 / 范围外

**范围内**：上述全部静态前端 + WebGL intro + 表单 client-side 校验 + SEO 基础。

**范围外（后续迭代）**：i18n、Headless CMS、表单后端（邮件发送）、真实视频拍摄、付费 stock 摄影替换 AI 图、Lighthouse 深度调优、Schema.org 细化（Product/Article 等）。
