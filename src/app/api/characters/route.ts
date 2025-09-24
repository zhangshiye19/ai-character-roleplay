import { NextResponse } from 'next/server';
import { characterService } from '@/lib/db';

export async function GET() {
  try {
    const characters = await characterService.getAll();

    return NextResponse.json({
      characters: characters.map((character) => ({
        id: character.id,
        name: character.name,
        description: character.description,
        category: character.category,
        avatar: character.avatar,
        isActive: character.isActive,
        createdAt: character.createdAt,
        updatedAt: character.updatedAt,
      })),
    });
  } catch (error) {
    console.error('Get characters error:', error);
    return NextResponse.json({ error: '服务器内部错误' }, { status: 500 });
  }
}
