# 贡献指南

感谢你考虑为 JSX Runner 做出贡献！我们欢迎任何形式的贡献，包括但不限于：

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🔧 提交代码修复
- 🎨 改进 UI/UX 设计

## 如何开始

### 1. Fork 项目

点击项目页面右上角的 "Fork" 按钮，将项目 Fork 到你的 GitHub 账号。

### 2. 克隆仓库

```bash
git clone https://github.com/your-username/jsx-runner.git
cd jsx-runner
```

### 3. 安装依赖

```bash
npm install
```

### 4. 创建分支

```bash
git checkout -b feature/your-feature-name
```

### 5. 进行开发

```bash
npm run dev
```

开发服务器将在 `http://localhost:3000` 启动。

## 开发规范

### 代码风格

我们遵循 ESLint Standard 规范：

- 使用 2 空格缩进
- 字符串使用单引号
- 语句末尾不加分号（除非需要）
- 语句块前后使用空格

运行代码检查：

```bash
npm run lint
```

自动修复代码风格问题：

```bash
npm run lint:fix
```

### 添加新页面

1. 在 `src/pages/` 目录下创建新的 JSX 文件，例如 `new-page.jsx`

```jsx
import React from 'react'

export default function NewPage() {
  return (
    <div style={{ minHeight: '100vh', padding: '40px' }}>
      <h1>新页面</h1>
      <p>页面内容...</p>
    </div>
  )
}
```

2. 在 `src/pages/index.jsx` 中添加页面配置

```jsx
const pages = [
  // ... 现有页面
  { name: 'new-page', title: '新页面标题' }
]
```

3. 访问新页面：`http://localhost:3000/?page=new-page`

### 组件规范

- 使用函数式组件
- 使用内联样式（保持与现有风格一致）
- 保持组件简洁，每个文件不超过 300 行
- 使用有意义的命名

## 提交流程

### 1. 提交更改

```bash
git add .
git commit -m "feat: add new feature description"
```

提交信息格式：
- `feat:` 新功能
- `fix:` 修复 Bug
- `docs:` 文档更新
- `style:` 代码格式（不影响功能）
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建/工具相关

### 2. 推送到你的 Fork

```bash
git push origin feature/your-feature-name
```

### 3. 创建 Pull Request

1. 访问你的 GitHub 仓库页面
2. 点击 "New Pull Request"
3. 提供清晰的 PR 描述：
   - 改动了什么
   - 为什么这样改动
   - 相关的 Issue（如果有）
   - 截图或视频（如果是 UI 改动）

## Pull Request 检查清单

在提交 PR 之前，请确保：

- [ ] 代码通过了 `npm run lint` 检查
- [ ] 新增的功能有相应的文档说明
- [ ] 提交信息符合规范
- [ ] PR 描述清晰完整
- [ ] 没有引入不必要的依赖
- [ ] 项目可以正常构建（`npm run build`）

## Bug 报告

如果你发现了 Bug，请创建一个 Issue，包含：

1. **Bug 描述**：清晰简洁地描述问题
2. **复现步骤**：如何触发这个 Bug
3. **预期行为**：你期望发生什么
4. **实际行为**：实际发生了什么
5. **环境信息**：
   - 操作系统和版本
   - 浏览器和版本
   - Node.js 版本

## 功能建议

我们乐于接受新功能的建议！在创建 Issue 之前，请先：

1. 检查是否已有相似的建议
2. 说明这个功能的使用场景
3. 提供可能的实现思路（如果有）

## 代码审查

所有 Pull Request 都需要经过代码审查。审查者可能会：

- 要求修改代码风格问题
- 提出优化建议
- 询问设计决策的原因

请保持开放的心态，积极配合审查意见。

## 行为准则

- 尊重不同的观点和经验
- 接受建设性的批评
- 关注对社区最有利的事情
- 对其他社区成员表示同理心

## 获取帮助

如果你有任何问题：

- 查看 [README.md](README.md) 了解项目使用方法
- 搜索已有的 [Issues](../../issues)
- 创建新的 Issue 并标记为 `question`

## 许可证

通过贡献代码，你同意你的贡献将在 [MIT 许可证](LICENSE) 下发布。

再次感谢你的贡献！🎉
