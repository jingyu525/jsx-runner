---
name: jsx-runner 开源项目化改造计划
overview: 将现有的 JSX 运行器项目改造成一个完整的开源项目，包括添加开源项目必需文件、完善文档、配置 CI/CD、优化项目结构等。
design:
  architecture:
    framework: react
  styleKeywords:
    - 深色主题
    - 渐变强调
    - 卡片式布局
    - 现代简洁
  fontSystem:
    fontFamily: "'SF Pro Display', 'PingFang SC', 'Segoe UI', 'Noto Sans SC', sans-serif"
    heading:
      size: 32px
      weight: 700
    subheading:
      size: 18px
      weight: 600
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#6366f1"
      - "#10b981"
      - "#a5b4fc"
    background:
      - "#0f1117"
      - "#161822"
      - "#0a0a12"
    text:
      - "#f1f5f9"
      - "#e2e8f0"
      - "#cbd5e1"
    functional:
      - "#ef4444"
      - "#f59e0b"
      - "#34d399"
todos:
  - id: create-license-gitignore
    content: 创建 LICENSE 文件（MIT 协议）和 .gitignore 文件
    status: completed
  - id: create-contributing-changelog
    content: 创建 CONTRIBUTING.md 和 CHANGELOG.md 文档
    status: completed
  - id: setup-eslint
    content: 配置 ESLint 和代码规范（.eslintrc.json，更新 package.json）
    status: completed
  - id: enhance-readme
    content: 完善 README.md（添加 badges、功能特性、详细使用说明）
    status: completed
  - id: setup-github-actions
    content: 配置 GitHub Actions CI/CD 工作流（ci.yml 和 cd.yml）
    status: completed
  - id: fix-pages-list
    content: 修复 index.jsx 中的 pages 列表，确保与实际文件对应
    status: completed
    dependencies:
      - enhance-readme
---

## 产品概述

JSX Runner 是一个专门用于内容创作和预览的轻量级 React 应用平台。通过 URL 参数动态加载不同的 JSX 页面组件，支持快速预览和迭代内容。

## 核心功能

- 动态页面加载：通过 URL 参数动态加载不同的 React 组件页面
- 首页导航：展示所有可用页面的列表入口
- 内容预览：包含文章规划、技术债文章、杠杆思维文章等完整内容展示
- 分段阅读：支持长文章分段阅读，带有进度条和导航
- 推广文案：提供多场景（朋友圈、技术群、社区）的推广文案模板
- 视觉设计：包含文章封面设计预览功能

## 项目改造目标

将现有项目改造为完整的开源项目，发布到 GitHub，便于社区使用和贡献。

## 技术栈

- 前端框架：React 18.2.0
- 构建工具：Vite 4.4.5
- 代码规范：ESLint Standard（2空格缩进、单引号、无分号）
- 图标库：lucide-react 0.263.1
- Node.js API：使用最新推荐 API，避免已废弃 API

## 实现方案

### 改造策略

基于现有项目结构，补充开源项目必需文件和配置，保持现有功能和代码风格不变。

### 关键决策

1. **保留现有架构**：不改变 React + Vite 技术栈和动态加载机制
2. **补充开源规范**：添加 LICENSE、.gitignore、CONTRIBUTING.md 等标准文件
3. **完善文档体系**：增强 README.md，添加 CHANGELOG.md 和开发文档
4. **集成 CI/CD**：使用 GitHub Actions 实现自动化测试和部署

### 性能与可靠性

- 构建优化：保持现有 Vite 配置，sourcemap 支持
- 代码分割：利用动态 import 实现按需加载，减少初始加载时间
- 代码质量：遵循 ESLint Standard 规范，确保代码一致性

## 架构设计

### 项目结构

```
jsx-runner/
├── .github/                  # GitHub Actions 工作流
│   └── workflows/
│       ├── ci.yml           # 持续集成
│       └── cd.yml           # 持续部署
├── src/
│   ├── pages/               # 页面组件目录
│   │   ├── index.jsx        # 首页列表
│   │   ├── article_plan.jsx  # 文章规划页面
│   │   ├── article2_full.jsx # 技术债文章
│   │   └── article3_full.jsx # 杠杆思维文章
│   └── mount.jsx           # 主入口，动态加载机制
├── .gitignore              # Git 忽略规则
├── .eslintrc.json          # ESLint 配置
├── LICENSE                 # MIT 许可证
├── CONTRIBUTING.md         # 贡献指南
├── CHANGELOG.md            # 变更日志
├── README.md               # 项目说明（需完善）
├── index.html              # 通用宿主页面
├── vite.config.js          # Vite 配置
└── package.json            # 项目依赖配置
```

### 组件流程

```
URL 参数解析 → mount.jsx
              ↓
      根据 page 参数
              ↓
    动态 import 加载 → 对应页面组件
              ↓
      ReactDOM.createRoot() 挂载
```

## 目录结构

```
project-root/
├── .github/
│   └── workflows/
│       ├── ci.yml          # [NEW] GitHub Actions CI 配置，实现自动化测试和代码质量检查
│       └── cd.yml          # [NEW] GitHub Actions CD 配置，实现自动部署到 GitHub Pages
├── src/
│   ├── pages/
│   │   ├── index.jsx       # [MODIFY] 首页列表组件，保持现有功能，确保 pages 数组与实际文件对应
│   │   ├── article_plan.jsx # [KEEP] 文章规划页面，无需修改
│   │   ├── article2_full.jsx # [KEEP] 技术债文章页面，无需修改
│   │   └── article3_full.jsx # [KEEP] 杠杆思维文章页面，无需修改
│   └── mount.jsx          # [KEEP] 主入口文件，保持动态加载机制
├── .eslintrc.json         # [NEW] ESLint 配置文件，定义代码规范和规则
├── .gitignore             # [NEW] Git 忽略规则文件，排除 node_modules、dist、.DS_Store 等
├── CHANGELOG.md           # [NEW] 变更日志文件，记录版本历史和重要变更
├── CONTRIBUTING.md        # [NEW] 贡献指南文件，说明如何参与项目贡献
├── LICENSE                # [NEW] MIT 许可证文件，开源协议声明
├── README.md              # [MODIFY] 项目说明文件，添加 badges、详细安装使用说明、功能特性等
├── index.html             # [KEEP] 通用宿主页面，无需修改
├── package.json           # [MODIFY] 项目依赖配置，添加 scripts（lint、lint:fix、format）、devDependencies（ESLint）
└── vite.config.js         # [KEEP] Vite 配置文件，无需修改
```

## 关键代码结构

**package.json scripts 配置**

```
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src/**/*.{js,jsx}",
    "lint:fix": "eslint src/**/*.{js,jsx} --fix",
    "format": "prettier --write src/**/*.{js,jsx}"
  }
}
```

**.eslintrc.json 配置**

```
{
  "extends": ["standard"],
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module",
    "ecmaFeatures": {
      "jsx": true
    }
  },
  "rules": {
    "no-console": "off",
    "react/react-in-jsx-scope": "off"
  }
}
```

设计风格保持现有内联样式方案，不引入新的 UI 组件库。整体采用简洁现代的深色主题设计，适合内容创作和预览场景。

## 页面规划

现有页面保持不变：

1. 首页（index.jsx）- 渐变背景 + 卡片式页面列表
2. 文章规划页（article_plan.jsx）- 深色背景 + 标签页切换
3. 技术债文章页（article2_full.jsx）- 深色背景 + 分段阅读
4. 杠杆思维文章页（article3_full.jsx）- 深色背景 + 封面设计预览

## 设计风格

- 深色主题（#0f1117、#161822、#0a0a12）
- 渐变强调（linear-gradient(135deg, #6366f1, #10b981)）
- 卡片式布局 + 圆角（12-16px）
- 清晰的视觉层次和间距系统