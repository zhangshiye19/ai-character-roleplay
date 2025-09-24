'use client';

import React, { useState, useEffect } from 'react';
import { Button, Loading } from '@/components/ui';
import {
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  TrashIcon,
  PencilIcon,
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
  onConversationDeleted?: (conversationId: string) => void;
  className?: string;
}

export interface ChatSidebarRef {
  refreshConversations: () => void;
}

export const ChatSidebar = React.forwardRef<ChatSidebarRef, ChatSidebarProps>(
  (
    {
      selectedConversationId,
      onConversationSelect,
      onNewChat,
      onConversationDeleted,
      className,
    },
    ref
  ) => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [contextMenu, setContextMenu] = useState<{
      show: boolean;
      x: number;
      y: number;
      conversationId: string;
    } | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [editing, setEditing] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState<string>('');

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

    const handleContextMenu = (e: React.MouseEvent, conversationId: string) => {
      e.preventDefault();
      setContextMenu({
        show: true,
        x: e.clientX,
        y: e.clientY,
        conversationId,
      });
    };

    const handleRenameConversation = (conversationId: string) => {
      const conversation = conversations.find(
        (conv) => conv.id === conversationId
      );
      if (conversation) {
        setEditing(conversationId);
        setEditingTitle(conversation.title);
        setContextMenu(null);
      }
    };

    const handleSaveRename = async (conversationId: string) => {
      if (!editingTitle.trim()) {
        setEditing(null);
        return;
      }

      try {
        const response = await fetch('/api/conversations', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            conversationId,
            title: editingTitle.trim(),
          }),
        });

        if (response.ok) {
          // 更新本地状态
          setConversations((prev) =>
            prev.map((conv) =>
              conv.id === conversationId
                ? { ...conv, title: editingTitle.trim() }
                : conv
            )
          );
        } else {
          console.error('Failed to rename conversation');
        }
      } catch (error) {
        console.error('Failed to rename conversation:', error);
      } finally {
        setEditing(null);
        setEditingTitle('');
      }
    };

    const handleCancelRename = () => {
      setEditing(null);
      setEditingTitle('');
    };

    const handleDeleteConversation = async (conversationId: string) => {
      if (deleting) return;

      setDeleting(conversationId);
      setContextMenu(null);

      try {
        const response = await fetch('/api/conversations', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ conversationId }),
        });

        if (response.ok) {
          // 从列表中移除对话
          setConversations((prev) =>
            prev.filter((conv) => conv.id !== conversationId)
          );

          // 如果删除的是当前选中的对话，通知父组件
          if (selectedConversationId === conversationId) {
            onConversationDeleted?.(conversationId);
          }
        } else {
          console.error('Failed to delete conversation');
        }
      } catch (error) {
        console.error('Failed to delete conversation:', error);
      } finally {
        setDeleting(null);
      }
    };

    // 点击其他地方关闭右键菜单
    useEffect(() => {
      const handleClickOutside = () => {
        setContextMenu(null);
      };

      if (contextMenu?.show) {
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
      }
    }, [contextMenu]);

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
              className="w-full h-8 p-0 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:shadow-md transition-all duration-200"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </div>
          <div className="p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onNewChat}
              className="w-full h-8 p-0 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:shadow-md transition-all duration-200"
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
              className="h-6 w-6 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 hover:shadow-md transition-all duration-200"
            >
              <ChevronLeftIcon className="h-3 w-3" />
            </Button>
          </div>
          <Button
            onClick={onNewChat}
            className="w-full justify-start hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 hover:shadow-md"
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
                <div key={conversation.id} className="relative">
                  {editing === conversation.id ? (
                    // 编辑模式
                    <div className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                            <span className="text-xs font-medium text-blue-600 dark:text-blue-300">
                              {conversation.character.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={editingTitle}
                            onChange={(e) => setEditingTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSaveRename(conversation.id);
                              } else if (e.key === 'Escape') {
                                handleCancelRename();
                              }
                            }}
                            onBlur={() => handleSaveRename(conversation.id)}
                            className="w-full text-sm font-medium bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {formatTime(conversation.updatedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // 正常显示模式
                    <button
                      onClick={() => onConversationSelect(conversation.id)}
                      onContextMenu={(e) =>
                        handleContextMenu(e, conversation.id)
                      }
                      disabled={deleting === conversation.id}
                      className={cn(
                        'w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors',
                        selectedConversationId === conversation.id &&
                          'bg-gray-100 dark:bg-gray-800',
                        deleting === conversation.id &&
                          'opacity-50 cursor-not-allowed'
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
                        {deleting === conversation.id && (
                          <div className="flex-shrink-0">
                            <Loading size="sm" />
                          </div>
                        )}
                      </div>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 右键菜单 */}
        {contextMenu?.show && (
          <div
            className="fixed z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-1 min-w-[120px]"
            style={{
              left: contextMenu.x,
              top: contextMenu.y,
            }}
          >
            <button
              onClick={() =>
                handleRenameConversation(contextMenu.conversationId)
              }
              className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center space-x-2"
            >
              <PencilIcon className="h-4 w-4" />
              <span>重命名</span>
            </button>
            <button
              onClick={() =>
                handleDeleteConversation(contextMenu.conversationId)
              }
              className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center space-x-2"
            >
              <TrashIcon className="h-4 w-4" />
              <span>删除对话</span>
            </button>
          </div>
        )}
      </div>
    );
  }
);

ChatSidebar.displayName = 'ChatSidebar';
