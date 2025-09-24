'use client';

import { useSearchParams } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  PageLayout,
  Button,
} from '@/components/ui';
import { Suspense } from 'react';

function ChatContent() {
  const searchParams = useSearchParams();
  const characterId = searchParams.get('character');

  return (
    <PageLayout
      title="聊天"
      description={
        characterId ? `与角色 ${characterId} 对话` : '选择一个角色开始对话'
      }
    >
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>聊天功能开发中</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              聊天功能正在开发中，敬请期待！
            </p>
            {characterId && (
              <p className="text-sm text-muted-foreground">
                选中的角色ID: {characterId}
              </p>
            )}
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => window.history.back()}>
                返回
              </Button>
              <Button disabled>开始语音对话</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <ChatContent />
    </Suspense>
  );
}
