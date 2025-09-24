# AI 角色扮演网站

一个基于 Next.js 的 AI 角色扮演网站，用户可以搜索并选择感兴趣的角色（如哈利波特、苏格拉底等），并通过语音聊天的方式与这些 AI 角色进行互动对话。

## 功能特性

- 🔍 **角色搜索和浏览** - 搜索和发现各种历史人物、虚构角色等
- 🎙️ **语音对话** - 支持语音识别和语音合成的实时对话
- 💬 **AI 角色扮演** - 基于 GPT-4 的智能角色对话
- 📱 **响应式设计** - 支持桌面、平板和移动设备
- 📚 **对话历史** - 保存和管理对话记录
- ⚙️ **个性化设置** - 自定义语音、语言等设置

## 技术栈

- **前端**: Next.js 14, React, TypeScript, Tailwind CSS
- **状态管理**: Zustand
- **数据库**: PostgreSQL + Prisma ORM
- **AI 服务**: OpenAI GPT-4 API
- **语音服务**: Web Speech API + Azure Speech Services
- **部署**: Vercel

## 开始使用

### 环境要求

- Node.js 18+
- PostgreSQL 数据库
- OpenAI API 密钥
- Azure Speech Services 密钥（可选）

### 安装依赖

```bash
npm install
```

### 环境配置

复制 `.env.example` 到 `.env.local` 并填入相应的配置：

```bash
cp .env.example .env.local
```

### 数据库设置

#### 方式一：一键设置（推荐）

```bash
npm run db:setup
```

#### 方式二：分步设置

```bash
# 生成 Prisma 客户端
npm run db:generate

# 推送数据库架构
npm run db:push

# 运行种子数据
npm run db:seed
```

#### 其他数据库命令

```bash
# 打开数据库管理界面
npm run db:studio

# 重置数据库
npm run db:reset
```

### 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 运行 ESLint 检查
- `npm run test` - 运行测试
- `npm run db:generate` - 生成 Prisma 客户端
- `npm run db:push` - 推送数据库架构

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 认证相关页面
│   ├── characters/        # 角色相关页面
│   ├── chat/             # 聊天页面
│   ├── profile/          # 用户中心
│   └── api/              # API 路由
├── components/           # 可复用组件
│   ├── ui/              # 基础 UI 组件
│   ├── character/       # 角色相关组件
│   ├── chat/           # 聊天相关组件
│   └── voice/          # 语音相关组件
├── lib/                # 工具库和配置
├── hooks/              # 自定义 React Hooks
├── stores/             # Zustand 状态管理
└── types/              # TypeScript 类型定义
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License
