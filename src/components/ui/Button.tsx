import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'error';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  iconName?: string;
  children?: ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-primary text-on-primary shadow-md hover:shadow-lg',
  secondary: 'bg-secondary text-on-secondary shadow-md hover:shadow-lg',
  outline: 'border-2 border-primary text-primary bg-transparent hover:bg-primary/5',
  ghost: 'text-on-surface-variant bg-transparent hover:bg-surface-container-high',
  error: 'bg-error text-on-error shadow-md hover:shadow-lg',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-2.5 body-md gap-2',
  lg: 'px-8 py-3.5 body-lg gap-2',
  xl: 'px-12 py-5 headline-md gap-3',
};

export function Button({
  variant = 'primary',
  size = 'md',
  iconName,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {iconName && <Icon name={iconName} size={20} />}
      {children}
    </button>
  );
}
