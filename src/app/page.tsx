'use client';

import React, { useState } from 'react';
import { CharacterSelector } from '@/components/chat/CharacterSelector';
import { SimpleChatWindow } from '@/components/chat/SimpleChatWindow';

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

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* 顶部角色选择器 */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3">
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
      <div className="flex-1 container mx-auto px-4 py-0">
        <SimpleChatWindow character={selectedCharacter} className="h-full" />
      </div>
    </div>
  );
}
