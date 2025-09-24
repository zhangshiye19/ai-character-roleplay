'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Loading, ErrorMessage } from '@/components/ui';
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

interface SimpleChatWindowProps {
  character: Character | null;
  conversationId?: string;
  onConversationCreated?: (conversationId: string) => void;
  className?: string;
}

export const SimpleChatWindow: React.FC<SimpleChatWindowProps> = ({
  character,
  conversationId: propConversationId,
  onConversationCreated,
  className,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | undefined>(
    propConversationId
  );
  const [loadingConversation, setLoadingConversation] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState<string>('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 加载现有对话
  useEffect(() => {
    if (propConversationId) {
      loadConversation(propConversationId);
    } else {
      // 重置对话
      setMessages([]);
      setConversationId(undefined);
      setError(null);
    }
  }, [propConversationId]);

  // 当角色改变时重置对话（仅在没有指定对话ID时）
  useEffect(() => {
    if (character && !propConversationId) {
      setMessages([]);
      setConversationId(undefined);
      setError(null);
    }
  }, [character?.id, character, propConversationId]);

  const loadConversation = async (convId: string) => {
    setLoadingConversation(true);
    setError(null);

    try {
      const response = await fetch(`/api/conversations/${convId}`);
      if (response.ok) {
        const data = await response.json();
        const conversation = data.conversation;

        // 设置消息
        const formattedMessages =
          conversation.messages?.map(
            (msg: {
              id: string;
              content: string;
              role: string;
              createdAt: string;
            }) => ({
              id: msg.id,
              content: msg.content,
              role: msg.role as 'USER' | 'ASSISTANT',
              createdAt: new Date(msg.createdAt),
            })
          ) || [];

        setMessages(formattedMessages);
        setConversationId(convId);
      } else {
        setError('加载对话失败');
      }
    } catch (error) {
      console.error('Failed to load conversation:', error);
      setError('加载对话失败');
    } finally {
      setLoadingConversation(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (isLoading || isStreaming || !character) return;

    // 添加用户消息到界面
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      content: message,
      role: 'USER',
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setIsStreaming(true);
    setStreamingMessage('');
    setError(null);

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          characterId: character.id,
          message,
          conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.type === 'conversation') {
                // 更新对话ID
                if (!conversationId) {
                  setConversationId(data.conversationId);
                  onConversationCreated?.(data.conversationId);
                }
              } else if (data.type === 'content') {
                // 更新流式内容
                fullResponse += data.content;
                setStreamingMessage(fullResponse);
              } else if (data.type === 'end') {
                // 流式传输结束
                const aiMessage: Message = {
                  id: `ai-${Date.now()}`,
                  content: data.fullResponse,
                  role: 'ASSISTANT',
                  createdAt: new Date(),
                };
                setMessages((prev) => [...prev, aiMessage]);
                setStreamingMessage('');
                break;
              } else if (data.type === 'error') {
                throw new Error(data.error);
              }
            } catch (parseError) {
              console.error('Failed to parse SSE data:', parseError);
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setError('发送消息失败，请重试');
      // 移除临时用户消息
      setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
      setStreamingMessage('');
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto px-4">
        {loadingConversation ? (
          <div className="flex items-center justify-center h-full">
            <Loading text="加载对话中..." />
          </div>
        ) : messages.length === 0 && character ? (
          <div className="flex items-center justify-center h-full text-center p-8">
            <div>
              <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                  {character.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                与 {character.name} 对话
              </h3>
              <p className="text-muted-foreground">
                你好！我是 {character.name}，有什么想聊的吗？
              </p>
            </div>
          </div>
        ) : !character ? (
          <div className="flex items-center justify-center h-full text-center p-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                选择一个角色开始对话
              </h3>
              <p className="text-muted-foreground">
                从上方选择一个角色，然后开始你的AI角色扮演之旅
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
            {isStreaming && streamingMessage && (
              <ChatMessage
                key="streaming"
                message={{
                  id: 'streaming',
                  content: streamingMessage,
                  role: 'ASSISTANT',
                  createdAt: new Date(),
                }}
                character={character}
              />
            )}
            {isLoading && !isStreaming && (
              <div className="flex justify-center p-4">
                <Loading text={`${character.name} 正在思考...`} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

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
      <div className="border-t">
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading || isStreaming || !character}
          placeholder={
            character ? `与 ${character.name} 对话...` : '请先选择一个角色'
          }
        />
      </div>
    </div>
  );
};
