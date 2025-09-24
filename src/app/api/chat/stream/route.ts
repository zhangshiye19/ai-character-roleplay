import { NextRequest } from 'next/server';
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
      return new Response('缺少必要参数', { status: 400 });
    }

    // 获取角色信息
    const character = await characterService.getById(characterId);
    if (!character) {
      return new Response('角色不存在', { status: 404 });
    }

    // 获取或创建对话
    let conversation;
    if (conversationId) {
      conversation = await conversationService.getById(conversationId);
      if (!conversation) {
        return new Response('对话不存在', { status: 404 });
      }
    } else {
      // 创建新对话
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

    // 创建流式响应
    const encoder = new TextEncoder();
    let fullResponse = '';

    const stream = new ReadableStream({
      async start(controller) {
        try {
          // 发送对话ID
          const conversationData = {
            type: 'conversation',
            conversationId: conversation.id,
            character: {
              id: character.id,
              name: character.name,
              avatar: character.avatar,
            },
          };
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(conversationData)}\n\n`)
          );

          // 生成流式AI回复
          const responseStream = openaiService.generateStreamResponse(
            {
              name: character.name,
              personality: character.personality,
              background: character.background,
              category: character.category,
            },
            chatHistory.slice(0, -1), // 排除刚添加的用户消息
            message
          );

          for await (const chunk of responseStream) {
            fullResponse += chunk;
            const data = {
              type: 'content',
              content: chunk,
            };
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
            );
          }

          // 保存完整的AI回复
          await messageService.create({
            conversationId: conversation.id,
            content: fullResponse,
            role: 'ASSISTANT',
          });

          // 如果是新对话且消息数量达到一定数量，生成标题
          if (
            messages.length >= 4 &&
            conversation.title === `与${character.name}的对话`
          ) {
            const title = await openaiService.generateConversationTitle([
              ...chatHistory,
              { role: 'assistant', content: fullResponse },
            ]);

            await conversationService.update(conversation.id, { title });
          }

          // 发送结束信号
          const endData = {
            type: 'end',
            fullResponse,
          };
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(endData)}\n\n`)
          );

          controller.close();
        } catch (error) {
          console.error('Stream API Error:', error);
          const errorData = {
            type: 'error',
            error: '服务器内部错误',
          };
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(errorData)}\n\n`)
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat Stream API Error:', error);
    return new Response('服务器内部错误', { status: 500 });
  }
}
