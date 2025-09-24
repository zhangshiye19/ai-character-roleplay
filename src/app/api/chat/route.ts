import { NextRequest, NextResponse } from 'next/server';
import {
  characterService,
  conversationService,
  messageService,
} from '@/lib/db';
import { openaiService } from '@/lib/openai';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { characterId, message, conversationId } = await request.json();

    if (!characterId || !message) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 });
    }

    // 获取角色信息
    const character = await characterService.getById(characterId);
    if (!character) {
      return NextResponse.json({ error: '角色不存在' }, { status: 404 });
    }

    // 获取或创建对话
    let conversation;
    if (conversationId) {
      conversation = await conversationService.getById(conversationId);
      if (!conversation) {
        return NextResponse.json({ error: '对话不存在' }, { status: 404 });
      }
    } else {
      // 创建新对话（暂时使用固定用户ID，后续集成用户认证后修改）
      // 先确保演示用户存在
      let demoUser = await prisma.user.findUnique({
        where: { email: 'demo@example.com' },
      });

      if (!demoUser) {
        demoUser = await prisma.user.create({
          data: {
            email: 'demo@example.com',
            name: '演示用户',
            settings: {
              language: 'zh-CN',
              voiceSpeed: 1.0,
              aiDetailLevel: 'medium',
            },
          },
        });
      }

      conversation = await conversationService.create({
        userId: demoUser.id,
        characterId: character.id,
        title: `与${character.name}的对话`,
      });
    }

    // 保存用户消息
    await messageService.create({
      conversationId: conversation.id,
      content: message,
      role: 'USER',
    });

    // 获取对话历史
    const messages = await messageService.getByConversationId(conversation.id);
    const chatHistory = messages.map((msg) => ({
      role: msg.role.toLowerCase() as 'user' | 'assistant',
      content: msg.content,
    }));

    // 生成AI回复
    const aiResponse = await openaiService.generateResponse(
      {
        name: character.name,
        personality: character.personality,
        background: character.background,
        category: character.category,
      },
      chatHistory.slice(0, -1), // 排除刚添加的用户消息
      message
    );

    // 保存AI回复
    await messageService.create({
      conversationId: conversation.id,
      content: aiResponse,
      role: 'ASSISTANT',
    });

    // 如果是新对话且消息数量达到一定数量，生成标题
    if (
      messages.length >= 4 &&
      conversation.title === `与${character.name}的对话`
    ) {
      const title = await openaiService.generateConversationTitle([
        ...chatHistory,
        { role: 'assistant', content: aiResponse },
      ]);

      await conversationService.update(conversation.id, { title });
    }

    return NextResponse.json({
      response: aiResponse,
      conversationId: conversation.id,
      character: {
        id: character.id,
        name: character.name,
        avatar: character.avatar,
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 });
  }
}
