import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={cn('border-t bg-background', className)}>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 产品信息 */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">AI 角色扮演</h3>
            <p className="text-sm text-muted-foreground">
              与历史人物、虚构角色进行智能对话，体验沉浸式的角色扮演。
            </p>
          </div>

          {/* 功能链接 */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">功能</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/characters"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  角色浏览
                </Link>
              </li>
              <li>
                <Link
                  href="/chat"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  语音聊天
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  对话历史
                </Link>
              </li>
            </ul>
          </div>

          {/* 支持链接 */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">支持</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/help"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  帮助中心
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  隐私政策
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  服务条款
                </Link>
              </li>
            </ul>
          </div>

          {/* 联系信息 */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">联系我们</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>邮箱: support@ai-roleplay.com</li>
              <li>技术支持: tech@ai-roleplay.com</li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2024 AI 角色扮演. 保留所有权利.
            </p>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <Link
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                隐私政策
              </Link>
              <Link
                href="/terms"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                服务条款
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
