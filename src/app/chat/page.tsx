'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { PageLayout, Loading, ErrorMessage, Button } from '@/components/ui';
import { ChatWindow } from '@/components/chat';
import Link from 'next/link';

interface Character {
  id: string;
  name: string;
  avatar?: string;
  description: string;
}

function ChatContent() {
  const searchParams = useSearchParams();
  const characterId = searchParams.get('character');
  const conversationId = searchParams.get('conversation');

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (characterId) {
      loadCharacter(characterId);
    } else {
      setLoading(false);
    }
  }, [characterId]);

  const loadCharacter = async (id: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/characters/${id}`);
      if (!response.ok) {
        throw new Error('Failed to load character');
      }
      const data = await response.json();
      setCharacter(data.character);
    } catch (error) {
      console.error('Failed to load character:', error);
      setError('加载角色失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <PageLayout title="聊天">
        <div className="flex justify-center items-center h-64">
          <Loading text="加载角色信息..." />
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout title="聊天">
        <div className="max-w-md mx-auto">
          <ErrorMessage
            title="加载失败"
            message={error}
            onRetry={() => characterId && loadCharacter(characterId)}
          />
        </div>
      </PageLayout>
    );
  }

  if (!characterId || !character) {
    return (
      <PageLayout title="选择角色" description="请选择一个角色开始对话">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">你还没有选择要对话的角色</p>
          <Link href="/characters">
            <Button>浏览角色</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title={`与 ${character.name} 对话`}
      description={character.description}
    >
      <div className="max-w-4xl mx-auto">
        <ChatWindow
          character={character}
          conversationId={conversationId || undefined}
        />
      </div>
    </PageLayout>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <PageLayout title="聊天">
          <div className="flex justify-center items-center h-64">
            <Loading text="加载中..." />
          </div>
        </PageLayout>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
