# 个人作品集网站

一个基于 Next.js 15 + TypeScript + Tailwind CSS 构建的个人作品集网站。

## 技术栈

- **框架**: Next.js 16.2.1
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **图标**: React Icons
- **部署**: Vercel

## 功能特性

- ✨ 极简深色主题设计
- 📱 完全响应式适配
- 🎭 平滑滚动和过渡动画
- 🚀 静态页面生成，加载极速
- 💾 数据配置化，易于修改

## 项目结构

```
src/
├── app/                 # Next.js App Router
│   ├── about/          # 关于我页面
│   ├── contact/        # 联系方式页面
│   ├── projects/       # 项目展示页面
│   ├── page.tsx        # 首页
│   ├── layout.tsx      # 根布局
│   └── globals.css     # 全局样式
├── components/         # React 组件
│   ├── ProjectCard.tsx  # 项目卡片
│   ├── SkillTag.tsx     # 技能标签
│   └── SocialLink.tsx   # 社交链接
└── data/               # 静态数据配置
    ├── info.ts         # 个人信息
    ├── skills.ts       # 技能列表
    ├── projects.ts     # 项目数据
    └── contact.ts      # 联系方式
```

## 使用方法

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

### 构建部署

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

### 代码规范

```bash
# 运行 ESLint
npm run lint
```

## 自定义配置

### 修改个人信息

编辑 `src/data/info.ts` 文件，更新以下内容：
- `name`: 你的名字
- `title`: 个人标题/标语
- `subtitle`: 副标题
- `bio`: 个人简介
- `avatar`: 头像图片路径
- `backgroundImage`: 背景图片路径

### 修改技能列表

编辑 `src/data/skills.ts` 文件，添加或修改技能标签。

### 修改项目数据

编辑 `src/data/projects.ts` 文件，添加、修改或删除项目。

### 修改联系方式

编辑 `src/data/contact.ts` 文件，更新邮箱、GitHub、LinkedIn 等链接。

## 静态资源

请将以下文件放置在 `public/` 目录：
- `avatar.png`: 头像图片
- `background.jpg`: 首页背景图片
- `project1.jpg` ~ `project6.jpg`: 项目展示图片

## 页面说明

1. **首页** (/): 展示个人身份标识、头像、标题和快捷行动按钮
2. **关于我** (/about): 个人介绍和技能标签列表
3. **项目展示** (/projects): 项目卡片网格布局
4. **联系方式** (/contact): 联系信息和社交链接

## 设计风格

- 深色主题 (#0a0a0a)
- 极简高端质感
- 衬线字体做标题，无衬线字体做正文
- 暖色调强调色 (#a3a3a3)
- 平滑滚动和悬停动效

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

MIT
