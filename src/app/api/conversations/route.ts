import { NextRequest, NextResponse } from 'next/server';
import { conversationService } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // 暂时使用固定的用户邮箱，实际项目中应该从认证中获取
    // 先获取演示用户
    const { prisma } = await import('@/lib/prisma');
    const demoUser = await prisma.user.findUnique({
      where: { email: 'demo@example.com' },
    });

    if (!demoUser) {
      return NextResponse.json({
        success: true,
        conversations: [],
      });
    }

    const userId = demoUser.id;

    const conversations =
      await conversationService.getUserConversations(userId);

    // 生成对话标题（如果没有的话）
    const conversationsWithTitles = conversations.map((conv) => ({
      ...conv,
      title:
        conv.title ||
        (conv.messages && conv.messages.length > 0
          ? `与${conv.character.name}的对话`
          : `新对话`),
    }));

    return NextResponse.json({
      success: true,
      conversations: conversationsWithTitles,
    });
  } catch (error) {
    console.error('Failed to fetch conversations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch conversations' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { conversationId, title } = await request.json();

    if (!conversationId || !title) {
      return NextResponse.json(
        { success: false, error: 'Missing conversation ID or title' },
        { status: 400 }
      );
    }

    const updatedConversation = await conversationService.update(
      conversationId,
      { title }
    );

    return NextResponse.json({
      success: true,
      conversation: updatedConversation,
    });
  } catch (error) {
    console.error('Failed to update conversation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update conversation' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { conversationId } = await request.json();

    if (!conversationId) {
      return NextResponse.json(
        { success: false, error: 'Missing conversation ID' },
        { status: 400 }
      );
    }

    await conversationService.delete(conversationId);

    return NextResponse.json({
      success: true,
      message: 'Conversation deleted successfully',
    });
  } catch (error) {
    console.error('Failed to delete conversation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete conversation' },
      { status: 500 }
    );
  }
}
