'use client';

import React, { useState, useRef } from 'react';
import { CharacterSelector } from '@/components/chat/CharacterSelector';
import { SimpleChatWindow } from '@/components/chat/SimpleChatWindow';
import { ChatSidebar, ChatSidebarRef } from '@/components/chat/ChatSidebar';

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
  const sidebarRef = useRef<ChatSidebarRef>(null);

  const handleNewChat = () => {
    setSelectedConversationId(undefined);
  };

  const handleConversationSelect = async (conversationId: string) => {
    setSelectedConversationId(conversationId);

    // 获取对话信息来设置角色
    try {
      const response = await fetch(`/api/conversations/${conversationId}`);
      if (response.ok) {
        const data = await response.json();
        const conversation = data.conversation;
        setSelectedCharacter(conversation.character);
      }
    } catch (error) {
      console.error('Failed to load conversation character:', error);
    }
  };

  const handleConversationCreated = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    // 刷新侧边栏的对话列表
    sidebarRef.current?.refreshConversations();
  };

  const handleConversationDeleted = (conversationId: string) => {
    // 如果删除的是当前选中的对话，重置状态
    if (selectedConversationId === conversationId) {
      setSelectedConversationId(undefined);
      setSelectedCharacter(null);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* 侧边栏 */}
      <ChatSidebar
        ref={sidebarRef}
        selectedConversationId={selectedConversationId}
        onConversationSelect={handleConversationSelect}
        onNewChat={handleNewChat}
        onConversationDeleted={handleConversationDeleted}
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
