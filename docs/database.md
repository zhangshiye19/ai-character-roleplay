# 数据库设计文档

## 概述

本项目使用 PostgreSQL 作为主数据库，通过 Prisma ORM 进行数据访问。数据库设计支持用户管理、角色管理、对话历史等核心功能。

## 数据模型

### User (用户)

- `id`: 唯一标识符 (cuid)
- `email`: 邮箱地址 (唯一)
- `name`: 用户名 (可选)
- `avatar`: 头像URL (可选)
- `settings`: 用户设置 (JSON)
- `conversations`: 关联的对话列表
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### Character (角色)

- `id`: 唯一标识符 (cuid)
- `name`: 角色名称
- `description`: 角色描述
- `category`: 角色类别 (historical, fictional, celebrity, philosopher, scientist)
- `avatar`: 头像URL
- `personality`: 性格描述 (长文本)
- `background`: 背景介绍 (长文本)
- `voiceSettings`: 语音设置 (JSON)
- `isActive`: 是否激活
- `conversations`: 关联的对话列表
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### Conversation (对话)

- `id`: 唯一标识符 (cuid)
- `userId`: 用户ID (外键)
- `characterId`: 角色ID (外键)
- `title`: 对话标题 (可选)
- `messages`: 消息列表
- `user`: 关联用户
- `character`: 关联角色
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### Message (消息)

- `id`: 唯一标识符 (cuid)
- `conversationId`: 对话ID (外键)
- `content`: 消息内容 (长文本)
- `role`: 消息角色 (USER | ASSISTANT)
- `audioUrl`: 音频文件URL (可选)
- `conversation`: 关联对话
- `createdAt`: 创建时间

## 关系设计

```
User 1:N Conversation N:1 Character
Conversation 1:N Message
```

- 一个用户可以有多个对话
- 一个角色可以参与多个对话
- 一个对话包含多条消息
- 删除用户/角色/对话时会级联删除相关数据

## 索引策略

- `User.email`: 唯一索引，用于登录查询
- `Character.category`: 普通索引，用于分类查询
- `Character.isActive`: 普通索引，用于筛选激活角色
- `Conversation.userId`: 普通索引，用于查询用户对话
- `Conversation.updatedAt`: 普通索引，用于排序
- `Message.conversationId`: 普通索引，用于查询对话消息

## 数据类型说明

### VoiceSettings JSON 结构

```json
{
  "voiceId": "string", // 语音ID
  "speed": "number", // 语速 (0.5-2.0)
  "pitch": "number", // 音调 (0.5-2.0)
  "language": "string" // 语言代码 (zh-CN, en-US等)
}
```

### User Settings JSON 结构

```json
{
  "language": "string", // 界面语言
  "voiceSpeed": "number", // 默认语速
  "aiDetailLevel": "string" // AI回复详细程度 (brief, medium, detailed)
}
```

## 种子数据

数据库包含以下预设角色：

1. **哈利·波特** (fictional) - 霍格沃茨魔法学校学生
2. **苏格拉底** (philosopher) - 古希腊哲学家
3. **爱因斯坦** (scientist) - 理论物理学家
4. **孔子** (philosopher) - 中国古代思想家
5. **夏洛克·福尔摩斯** (fictional) - 虚构侦探
6. **居里夫人** (scientist) - 物理学家和化学家

## 数据库操作

### 开发环境设置

```bash
# 生成 Prisma 客户端
npm run db:generate

# 推送架构到数据库
npm run db:push

# 运行种子数据
npm run db:seed

# 一键设置 (推荐)
npm run db:setup
```

### 生产环境部署

```bash
# 运行迁移
npm run db:migrate

# 生成客户端
npm run db:generate
```

### 数据库管理

```bash
# 打开 Prisma Studio
npm run db:studio

# 重置数据库
npm run db:reset
```

## 性能考虑

1. **连接池**: 使用 Prisma 内置连接池管理
2. **查询优化**: 使用 `include` 和 `select` 优化查询
3. **分页**: 对话和消息列表使用分页查询
4. **缓存**: 角色数据可考虑 Redis 缓存
5. **索引**: 为常用查询字段添加索引

## 安全考虑

1. **数据验证**: 使用 Prisma 和 Zod 进行数据验证
2. **SQL注入**: Prisma 自动防护 SQL 注入
3. **敏感数据**: 用户设置等敏感数据加密存储
4. **访问控制**: 确保用户只能访问自己的数据
