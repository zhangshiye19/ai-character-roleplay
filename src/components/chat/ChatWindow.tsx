'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import {
  Loading,
  ErrorMessage,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  content: string;
  role: 'USER' | 'ASSISTANT';
  createdAt: Date;
}

interface Character {
  id: string;
  name: string;
  avatar?: string;
}

interface ChatWindowProps {
  character: Character;
  conversationId?: string;
  className?: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  character,
  conversationId,
  className,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentConversationId, setCurrentConversationId] = useState<
    string | undefined
  >(conversationId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 加载对话历史
  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    }
  }, [conversationId]);

  const loadConversation = async (id: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/chat/${id}`);
      if (!response.ok) {
        throw new Error('Failed to load conversation');
      }
      const data = await response.json();
      setMessages(
        data.conversation.messages.map(
          (msg: {
            id: string;
            content: string;
            role: 'USER' | 'ASSISTANT';
            createdAt: string;
          }) => ({
            ...msg,
            createdAt: new Date(msg.createdAt),
          })
        )
      );
      setCurrentConversationId(id);
    } catch (error) {
      console.error('Failed to load conversation:', error);
      setError('加载对话失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (isLoading) return;

    // 添加用户消息到界面
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      content: message,
      role: 'USER',
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          characterId: character.id,
          message,
          conversationId: currentConversationId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();

      // 更新对话ID
      if (!currentConversationId) {
        setCurrentConversationId(data.conversationId);
      }

      // 添加AI回复
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        content: data.response,
        role: 'ASSISTANT',
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
      setError('发送消息失败，请重试');
      // 移除临时用户消息
      setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className={cn('flex flex-col h-[600px]', className)}>
      {/* 聊天头部 */}
      <CardHeader className="flex-shrink-0 border-b">
        <CardTitle className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
            {character.avatar ? (
              <Image
                src={character.avatar}
                alt={character.name}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <span className="text-primary font-medium">
                {character.name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-semibold">{character.name}</h3>
            <p className="text-sm text-muted-foreground">在线</p>
          </div>
        </CardTitle>
      </CardHeader>

      {/* 消息列表 */}
      <CardContent className="flex-1 overflow-y-auto p-0">
        {messages.length === 0 && !isLoading ? (
          <div className="flex items-center justify-center h-full text-center p-8">
            <div>
              <p className="text-muted-foreground mb-2">
                开始与 {character.name} 对话吧！
              </p>
              <p className="text-sm text-muted-foreground">
                你可以问任何问题，我会尽力保持角色特色来回答。
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                character={character}
              />
            ))}
            {isLoading && (
              <div className="flex justify-center p-4">
                <Loading text={`${character.name} 正在思考...`} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </CardContent>

      {/* 错误提示 */}
      {error && (
        <div className="px-4 pb-2">
          <ErrorMessage
            message={error}
            onRetry={() => setError(null)}
            className="text-sm"
          />
        </div>
      )}

      {/* 输入框 */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isLoading}
        placeholder={`与 ${character.name} 对话...`}
      />
    </Card>
  );
};
