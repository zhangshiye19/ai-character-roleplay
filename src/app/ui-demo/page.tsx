'use client';

import React, { useState } from 'react';
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Modal,
  Loading,
  Skeleton,
  ErrorMessage,
  PageLayout,
  Container,
} from '@/components/ui';

export default function UIDemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.length < 3) {
      setInputError('至少需要3个字符');
    } else {
      setInputError('');
    }
  };

  return (
    <Container>
      <PageLayout
        title="UI 组件演示"
        description="展示所有基础UI组件的样式和功能"
      >
        <div className="space-y-8">
          {/* 按钮组件 */}
          <Card>
            <CardHeader>
              <CardTitle>按钮组件</CardTitle>
              <CardDescription>不同变体和尺寸的按钮</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">主要按钮</Button>
                <Button variant="secondary">次要按钮</Button>
                <Button variant="outline">边框按钮</Button>
                <Button variant="ghost">幽灵按钮</Button>
                <Button variant="destructive">危险按钮</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">小按钮</Button>
                <Button size="md">中按钮</Button>
                <Button size="lg">大按钮</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button loading>加载中</Button>
                <Button disabled>禁用按钮</Button>
              </div>
            </CardContent>
          </Card>

          {/* 输入组件 */}
          <Card>
            <CardHeader>
              <CardTitle>输入组件</CardTitle>
              <CardDescription>各种输入框样式</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="用户名"
                placeholder="请输入用户名"
                value={inputValue}
                onChange={handleInputChange}
                error={inputError}
                helperText="用户名将用于登录"
              />
              <Input label="密码" type="password" placeholder="请输入密码" />
              <Input
                label="邮箱"
                type="email"
                placeholder="请输入邮箱地址"
                disabled
                value="demo@example.com"
              />
            </CardContent>
          </Card>

          {/* 卡片组件 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>简单卡片</CardTitle>
                <CardDescription>这是一个简单的卡片示例</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  卡片内容区域，可以放置任何内容。
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm">操作按钮</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>带图标的卡片</CardTitle>
                <CardDescription>展示更复杂的卡片布局</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold">
                      AI
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">AI 助手</p>
                    <p className="text-sm text-muted-foreground">
                      智能对话系统
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 模态框组件 */}
          <Card>
            <CardHeader>
              <CardTitle>模态框组件</CardTitle>
              <CardDescription>弹出式对话框</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setIsModalOpen(true)}>打开模态框</Button>
            </CardContent>
          </Card>

          {/* 加载组件 */}
          <Card>
            <CardHeader>
              <CardTitle>加载组件</CardTitle>
              <CardDescription>各种加载状态指示器</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Loading size="sm" />
                <Loading size="md" />
                <Loading size="lg" />
              </div>
              <Loading text="正在加载数据..." />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </CardContent>
          </Card>

          {/* 错误组件 */}
          <ErrorMessage
            title="演示错误"
            message="这是一个错误消息的演示，用于展示错误处理组件的样式。"
            onRetry={() => alert('重试操作')}
          />
        </div>

        {/* 模态框 */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="演示模态框"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              这是一个模态框的演示内容。你可以在这里放置任何需要的内容。
            </p>
            <Input label="输入内容" placeholder="在模态框中输入内容" />
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                取消
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>确认</Button>
            </div>
          </div>
        </Modal>
      </PageLayout>
    </Container>
  );
}
