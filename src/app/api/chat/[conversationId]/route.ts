import { NextRequest, NextResponse } from 'next/server';
import { conversationService } from '@/lib/db';

interface RouteParams {
  params: Promise<{
    conversationId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { conversationId } = await params;

    const conversation = await conversationService.getById(conversationId);
    if (!conversation) {
      return NextResponse.json({ error: '对话不存在' }, { status: 404 });
    }

    return NextResponse.json({
      conversation: {
        id: conversation.id,
        title: conversation.title,
        character: {
          id: conversation.character.id,
          name: conversation.character.name,
          avatar: conversation.character.avatar,
        },
        messages:
          conversation.messages?.map((msg) => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            createdAt: msg.createdAt,
          })) || [],
        createdAt: conversation.createdAt,
        updatedAt: conversation.updatedAt,
      },
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { conversationId } = await params;

    await conversationService.delete(conversationId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete conversation error:', error);
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 });
  }
}
