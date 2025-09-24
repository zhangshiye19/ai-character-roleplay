'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  PageLayout,
  Loading,
  ErrorMessage,
} from '@/components/ui';
import Link from 'next/link';
import Image from 'next/image';

interface Character {
  id: string;
  name: string;
  description: string;
  category: string;
  avatar: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function CharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/characters');
      if (!response.ok) {
        throw new Error('Failed to load characters');
      }
      const data = await response.json();
      setCharacters(data.characters);
    } catch (error) {
      console.error('Failed to load characters:', error);
      setError('加载角色失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <PageLayout title="角色列表" description="选择一个角色开始对话">
        <div className="flex justify-center items-center h-64">
          <Loading text="加载角色中..." />
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout title="角色列表" description="选择一个角色开始对话">
        <div className="max-w-md mx-auto">
          <ErrorMessage
            title="加载失败"
            message={error}
            onRetry={loadCharacters}
          />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="角色列表" description="选择一个角色开始对话">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <Card
            key={character.id}
            className="hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  {character.avatar ? (
                    <Image
                      src={character.avatar}
                      alt={character.name}
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-primary">
                      {character.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{character.name}</CardTitle>
                  <p className="text-sm text-muted-foreground capitalize">
                    {character.category}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-3">
                {character.description}
              </CardDescription>
              <div className="flex justify-between items-center">
                <Link href={`/characters/${character.id}`}>
                  <Button variant="outline" size="sm">
                    查看详情
                  </Button>
                </Link>
                <Link href={`/chat?character=${character.id}`}>
                  <Button size="sm">开始对话</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {characters.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            暂无角色数据，请先运行数据库种子文件
          </p>
          <code className="bg-muted px-3 py-1 rounded text-sm">
            npm run db:seed
          </code>
        </div>
      )}
    </PageLayout>
  );
}
