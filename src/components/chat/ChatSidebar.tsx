'use client';

import React, { useState, useEffect } from 'react';
import { Button, Loading } from '@/components/ui';
import {
  PlusIcon,
  ChatBubbleLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface Conversation {
  id: string;
  title: string;
  character: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface ChatSidebarProps {
  selectedConversationId?: string;
  onConversationSelect: (conversationId: string) => void;
  onNewChat: () => void;
  className?: string;
}

export interface ChatSidebarRef {
  refreshConversations: () => void;
}

export const ChatSidebar = React.forwardRef<ChatSidebarRef, ChatSidebarProps>(
  (
    { selectedConversationId, onConversationSelect, onNewChat, className },
    ref
  ) => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCollapsed, setIsCollapsed] = useState(false);

    useEffect(() => {
      loadConversations();
    }, []);

    // 暴露刷新方法给父组件
    React.useImperativeHandle(ref, () => ({
      refreshConversations: loadConversations,
    }));

    const loadConversations = async () => {
      try {
        const response = await fetch('/api/conversations');
        if (response.ok) {
          const data = await response.json();
          setConversations(data.conversations);
        }
      } catch (error) {
        console.error('Failed to load conversations:', error);
      } finally {
        setLoading(false);
      }
    };

    const formatTime = (dateString: string) => {
      return formatDistanceToNow(new Date(dateString), {
        addSuffix: true,
        locale: zhCN,
      });
    };

    if (isCollapsed) {
      return (
        <div
          className={cn(
            'w-12 bg-gray-50 dark:bg-gray-900 border-r flex flex-col',
            className
          )}
        >
          <div className="p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(false)}
              className="w-full h-8 p-0"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </div>
          <div className="p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onNewChat}
              className="w-full h-8 p-0"
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div
        className={cn(
          'w-64 bg-gray-50 dark:bg-gray-900 border-r flex flex-col',
          className
        )}
      >
        {/* 头部 */}
        <div className="p-3 border-b">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm">聊天历史</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCollapsed(true)}
              className="h-6 w-6 p-0"
            >
              <ChevronLeftIcon className="h-3 w-3" />
            </Button>
          </div>
          <Button
            onClick={onNewChat}
            className="w-full justify-start"
            variant="outline"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            新建对话
          </Button>
        </div>

        {/* 对话列表 */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center p-4">
              <Loading size="sm" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              还没有聊天记录
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => onConversationSelect(conversation.id)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors',
                    selectedConversationId === conversation.id &&
                      'bg-gray-100 dark:bg-gray-800'
                  )}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-300">
                          {conversation.character.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate">
                        {conversation.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTime(conversation.updatedAt)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
);

ChatSidebar.displayName = 'ChatSidebar';
