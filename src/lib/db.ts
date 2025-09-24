import { prisma } from './prisma';
import type {
  Character as PrismaCharacter,
  User as PrismaUser,
  Conversation as PrismaConversation,
  Message as PrismaMessage,
  Prisma,
} from '@prisma/client';

// 扩展类型，包含关联数据
type ConversationWithRelations = PrismaConversation & {
  character: PrismaCharacter;
  user?: PrismaUser;
  messages?: PrismaMessage[];
};

// 角色相关操作
export const characterService = {
  // 获取所有活跃角色
  async getAll(): Promise<PrismaCharacter[]> {
    return prisma.character.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  // 根据ID获取角色
  async getById(id: string): Promise<PrismaCharacter | null> {
    return prisma.character.findUnique({
      where: { id },
    });
  },

  // 搜索角色
  async search(query: string, category?: string): Promise<PrismaCharacter[]> {
    return prisma.character.findMany({
      where: {
        isActive: true,
        AND: [
          {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
          category ? { category } : {},
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  // 按类别获取角色
  async getByCategory(category: string): Promise<PrismaCharacter[]> {
    return prisma.character.findMany({
      where: {
        isActive: true,
        category,
      },
      orderBy: { createdAt: 'desc' },
    });
  },
};

// 用户相关操作
export const userService = {
  // 根据邮箱获取用户
  async getByEmail(email: string): Promise<PrismaUser | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  },

  // 创建用户
  async create(userData: Prisma.UserCreateInput): Promise<PrismaUser> {
    return prisma.user.create({
      data: userData,
    });
  },

  // 更新用户
  async update(
    id: string,
    userData: Prisma.UserUpdateInput
  ): Promise<PrismaUser> {
    return prisma.user.update({
      where: { id },
      data: userData,
    });
  },
};

// 对话相关操作
export const conversationService = {
  // 获取用户的对话列表
  async getUserConversations(
    userId: string
  ): Promise<ConversationWithRelations[]> {
    return prisma.conversation.findMany({
      where: { userId },
      include: {
        character: true,
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1, // 只获取最后一条消息
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  },

  // 根据ID获取对话详情
  async getById(id: string): Promise<ConversationWithRelations | null> {
    return prisma.conversation.findUnique({
      where: { id },
      include: {
        character: true,
        user: true,
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  },

  // 创建新对话
  async create(data: {
    userId: string;
    characterId: string;
    title?: string;
  }): Promise<ConversationWithRelations> {
    return prisma.conversation.create({
      data,
      include: {
        character: true,
        user: true,
        messages: true,
      },
    });
  },

  // 更新对话
  async update(
    id: string,
    data: Prisma.ConversationUpdateInput
  ): Promise<ConversationWithRelations> {
    return prisma.conversation.update({
      where: { id },
      data,
      include: {
        character: true,
        user: true,
        messages: true,
      },
    });
  },

  // 删除对话
  async delete(id: string): Promise<void> {
    await prisma.conversation.delete({
      where: { id },
    });
  },
};

// 消息相关操作
export const messageService = {
  // 添加消息到对话
  async create(data: {
    conversationId: string;
    content: string;
    role: 'USER' | 'ASSISTANT';
    audioUrl?: string;
  }): Promise<PrismaMessage> {
    // 更新对话的最后更新时间
    await prisma.conversation.update({
      where: { id: data.conversationId },
      data: { updatedAt: new Date() },
    });

    return prisma.message.create({
      data,
    });
  },

  // 获取对话的消息列表
  async getByConversationId(conversationId: string): Promise<PrismaMessage[]> {
    return prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });
  },
};
