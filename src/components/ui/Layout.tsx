'use client';

import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { ErrorBoundary } from './ErrorBoundary';
import { useAppStore } from '@/stores/useAppStore';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  showFooter?: boolean;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  showSidebar = true,
  showFooter = true,
  className,
}) => {
  const { isSidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-background">
      <ErrorBoundary>
        {/* 头部 */}
        <Header />

        <div className="flex">
          {/* 侧边栏 */}
          {showSidebar && <Sidebar />}

          {/* 主内容区域 */}
          <main
            className={cn(
              'flex-1 min-h-[calc(100vh-4rem)]',
              showSidebar && 'md:ml-0',
              className
            )}
          >
            <div className="container mx-auto px-4 py-6">{children}</div>
          </main>
        </div>

        {/* 底部 */}
        {showFooter && <Footer />}
      </ErrorBoundary>
    </div>
  );
};

// 简化的页面布局组件
interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  description,
  className,
}) => {
  return (
    <div className={cn('space-y-6', className)}>
      {(title || description) && (
        <div className="space-y-2">
          {title && (
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
          )}
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

// 容器组件
interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

const Container: React.FC<ContainerProps> = ({
  children,
  size = 'lg',
  className,
}) => {
  const sizeClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div className={cn('mx-auto px-4', sizeClasses[size], className)}>
      {children}
    </div>
  );
};

export { Layout, PageLayout, Container };
