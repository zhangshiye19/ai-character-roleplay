import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/utils';

interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    role: 'USER' | 'ASSISTANT';
    createdAt: Date;
  };
  character?: {
    id: string;
    name: string;
    avatar?: string;
  };
  className?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  character,
  className,
}) => {
  const isUser = message.role === 'USER';

  return (
    <div
      className={cn(
        'flex gap-3 p-4',
        isUser ? 'flex-row-reverse' : 'flex-row',
        className
      )}
    >
      {/* 头像 */}
      <div className="flex-shrink-0">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
          {isUser ? (
            <span className="text-primary font-medium">你</span>
          ) : character?.avatar ? (
            <Image
              src={character.avatar}
              alt={character.name}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="text-primary font-medium">
              {character?.name?.charAt(0) || 'AI'}
            </span>
          )}
        </div>
      </div>

      {/* 消息内容 */}
      <div
        className={cn(
          'flex flex-col max-w-[70%]',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        {/* 发送者名称和时间 */}
        <div
          className={cn(
            'flex items-center gap-2 mb-1',
            isUser ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          <span className="text-sm font-medium text-foreground">
            {isUser ? '你' : character?.name || 'AI助手'}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(new Date(message.createdAt))}
          </span>
        </div>

        {/* 消息气泡 */}
        <div
          className={cn(
            'rounded-lg px-4 py-2 max-w-full break-words',
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
      </div>
    </div>
  );
};
