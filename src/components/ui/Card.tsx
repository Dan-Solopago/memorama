import { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'container' | 'dim' | 'glass' | 'lowest' | 'primary-container';
  children?: ReactNode;
}

const variantClasses: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-surface border border-outline-variant shadow-sm',
  container: 'bg-surface-container border border-outline-variant shadow-sm',
  dim: 'bg-surface-dim border border-outline-variant',
  glass: 'glass-panel border border-white/50 shadow-2xl',
  lowest: 'bg-surface-container-lowest border border-surface-variant shadow-xl',
  'primary-container': 'bg-primary/5 border border-primary/20',
};

export function Card({ variant = 'default', children, className = '', ...rest }: CardProps) {
  return (
    <div className={`rounded-xl ${variantClasses[variant]} ${className}`} {...rest}>
      {children}
    </div>
  );
}
