'use client';

import React, { useState, useEffect } from 'react';
import { CharacterSelector } from '@/components/chat/CharacterSelector';
import { SimpleChatWindow } from '@/components/chat/SimpleChatWindow';
import { ChatSidebar } from '@/components/chat/ChatSidebar';

interface Character {
  id: string;
  name: string;
  description: string;
  category: string;
  avatar: string;
}

export default function Home() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  );
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | undefined
  >();

  const handleNewChat = () => {
    setSelectedConversationId(undefined);
  };

  const handleConversationSelect = (conversationId: string) => {
    setSelectedConversationId(conversationId);
  };

  const handleConversationCreated = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    // 可以在这里刷新侧边栏的对话列表
  };

  return (
    <div className="flex h-screen bg-background">
      {/* 侧边栏 */}
      <ChatSidebar
        selectedConversationId={selectedConversationId}
        onConversationSelect={handleConversationSelect}
        onNewChat={handleNewChat}
      />

      {/* 主要内容区域 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部角色选择器 */}
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold">AI 角色扮演</h1>
                <div className="w-64">
                  <CharacterSelector
                    selectedCharacter={selectedCharacter}
                    onCharacterSelect={setSelectedCharacter}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 聊天区域 */}
        <div className="flex-1 px-4 py-0">
          <SimpleChatWindow
            character={selectedCharacter}
            conversationId={selectedConversationId}
            onConversationCreated={handleConversationCreated}
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
}
