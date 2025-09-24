import { NextRequest, NextResponse } from 'next/server';
import { characterService } from '@/lib/db';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const character = await characterService.getById(id);
    if (!character) {
      return NextResponse.json({ error: '角色不存在' }, { status: 404 });
    }

    return NextResponse.json({
      character: {
        id: character.id,
        name: character.name,
        description: character.description,
        category: character.category,
        avatar: character.avatar,
        personality: character.personality,
        background: character.background,
        voiceSettings: character.voiceSettings,
        isActive: character.isActive,
        createdAt: character.createdAt,
        updatedAt: character.updatedAt,
      },
    });
  } catch (error) {
    console.error('Get character error:', error);
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 });
  }
}
