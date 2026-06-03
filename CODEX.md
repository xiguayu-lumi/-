# 作品集网页项目约定

## 目标
- 使用 Next.js + TypeScript + Tailwind CSS + Framer Motion 构建个人作品集网页。
- 重点是结构清晰、内容易替换、视觉干净，不追求复杂交互。

## 目录约定
- `src/app/`：路由、页面和全局样式。
- `src/components/`：可复用 UI 组件。
- `src/sections/`：首页各个大区块组件。
- `src/data/`：项目数据、时间线数据、技能数据等内容源。
- `public/`：静态资源与后续图片文件。
- `public/images/photography/`：作品集网页使用的摄影拼贴图，沿用原始导出文件名，方便回溯到 `摄影/output/collages/` 源文件。

## 命名约定
- 组件文件使用 `PascalCase.tsx`。
- 数据文件使用 `camelCase.ts` 或 `kebab-case` 以项目内一致为准，这个项目统一用 `camelCase.ts`。
- 组件只负责展示，内容尽量放到 `src/data/`。

## 维护规则
- 新增页面模块先放进 `src/sections/`，再决定是否抽成公共组件。
- 视觉常量优先集中在 Tailwind class 组合中，避免到处散落重复写法。
- 图片先用占位块，不引入真实图片时不要临时塞无关素材。
- 改内容优先改数据文件，不要直接在组件里硬编码所有条目。

## 清理规则
- 临时测试文件、截图、一次性脚本用完就删，不留在仓库里。
- 旧内容替换时，优先删掉不用的占位字段，避免数据结构漂移。
