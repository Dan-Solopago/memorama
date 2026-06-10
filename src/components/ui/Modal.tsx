'use client';

import { useEffect, ReactNode } from 'react';

export interface ModalProps {
  variant?: 'default' | 'success' | 'failure';
  children: ReactNode;
  className?: string;
}

export function Modal({ variant = 'default', children, className = '' }: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const overlayClass =
    variant === 'success' ? 'bg-primary/5' :
    variant === 'failure' ? 'bg-error/5' :
    'bg-on-surface/30 backdrop-blur-sm';

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${overlayClass}`}>
      <div className={`bg-surface-container-lowest border border-surface-variant shadow-2xl rounded-[2rem] p-8 md:p-12 text-center max-w-lg w-full relative ${className}`}>
        {children}
      </div>
    </div>
  );
}
