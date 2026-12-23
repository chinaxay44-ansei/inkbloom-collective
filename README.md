# Dream Colour Printing 网站

网站源码及云服务器部署交付包。网站采用 React、TypeScript、TanStack Start 和 Vite，提供中英文页面。

## 文档

- [云服务器部署说明](docs/云服务器部署说明.md)：Docker 构建、启动、域名和 HTTPS 配置、更新与日常管理。
- [网站使用与维护手册](docs/网站使用与维护手册.md)：页面浏览、中英文切换、产品图片和视频等内容维护。

## 本地开发

安装 Node.js 24 和 npm，在项目目录运行：

```bash
npm ci
npm run dev
```

打开终端显示的地址。TypeScript 检查命令：`npx tsc --noEmit`。

## 云服务器部署

安装 Docker 和 Docker Compose，将 `SITE_URL` 设置为网站正式域名，再构建并启动：

```bash
export SITE_URL=https://www.dreamcolourprint.com
docker compose up -d --build
```

网站在服务器本机 `127.0.0.1:3000` 监听，通过反向代理对外提供服务。域名和 HTTPS 配置详见部署说明。

## 文件位置

| 路径 | 用途 |
| --- | --- |
| `src/routes/` | 网站页面 |
| `src/lib/i18n.tsx` | 中英文文案 |
| `src/data/dreamContent.ts` | 公司、团队等展示资料 |
| `src/data/productPhotos.ts` | 产品分类、图片列表和顺序 |
| `public/catalog-2026-11/` | 产品图片 |
| `public/product-videos/`、`public/factory-videos/` | 产品及工厂视频 |
| `src/assets/leadership/` | 领导人照片 |
| `public/book-flip/` | 首页翻书动画帧 |
| `Dockerfile`、`compose.yaml` | 云服务器镜像构建与运行配置 |
