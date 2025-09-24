'use client';

import React, { useState, useRef } from 'react';
import { Button, Input } from '@/components/ui';
import { PaperAirplaneIcon, MicrophoneIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = '输入消息...',
  className,
}) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleVoiceRecord = () => {
    // 语音录制功能待实现
    setIsRecording(!isRecording);
    // TODO: 集成语音识别
  };

  return (
    <div className={cn('border-t bg-background p-4', className)}>
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        {/* 语音录制按钮 */}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleVoiceRecord}
          disabled={disabled}
          className={cn(
            'flex-shrink-0 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md transition-all duration-200',
            isRecording &&
              'bg-red-500 text-white recording-pulse hover:bg-red-600'
          )}
        >
          <MicrophoneIcon className="h-4 w-4" />
        </Button>

        {/* 文本输入框 */}
        <div className="flex-1">
          <Input
            ref={inputRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            className="resize-none"
          />
        </div>

        {/* 发送按钮 */}
        <Button
          type="submit"
          disabled={disabled || !message.trim()}
          size="sm"
          className="flex-shrink-0 hover:bg-blue-600 hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:hover:scale-100 disabled:hover:shadow-none"
        >
          <PaperAirplaneIcon className="h-4 w-4" />
        </Button>
      </form>

      {isRecording && (
        <div className="mt-2 text-center">
          <span className="text-sm text-red-500 animate-pulse">
            🎙️ 正在录音...（功能开发中）
          </span>
        </div>
      )}
    </div>
  );
};
