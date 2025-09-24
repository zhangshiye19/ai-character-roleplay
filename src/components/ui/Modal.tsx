import React from 'react';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className,
}) => {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* 背景遮罩 */}
      <div className="fixed inset-0 bg-black/25" aria-hidden="true" />

      {/* 模态框容器 */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          className={cn(
            'w-full rounded-lg bg-background p-6 shadow-lg',
            sizeClasses[size],
            className
          )}
        >
          {/* 标题和关闭按钮 */}
          <div className="flex items-center justify-between mb-4">
            {title && (
              <DialogTitle className="text-lg font-semibold text-foreground">
                {title}
              </DialogTitle>
            )}
            <button
              onClick={onClose}
              className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* 内容 */}
          <div>{children}</div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export { Modal };
