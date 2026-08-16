import * as React from 'react';
import { cn } from '../../utils/cn';
import { Spinner } from './Spinner';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline' | 'gold' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses = {
  primary: 'bg-[#002147] text-white hover:bg-[#001733] shadow-sm active:scale-[0.98] focus-visible:ring-[#002147]',
  secondary: 'bg-white text-[#002147] border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm active:scale-[0.98] focus-visible:ring-[#002147]',
  gold: 'bg-[#FFD700] text-[#002147] font-semibold hover:bg-[#FCD400] shadow-sm active:scale-[0.98] focus-visible:ring-[#FFD700]',
  accent: 'bg-[#FFD700] text-[#002147] font-semibold hover:bg-[#FCD400] shadow-sm active:scale-[0.98] focus-visible:ring-[#FFD700]',
  destructive: 'bg-[#EF4444] text-white hover:bg-red-600 shadow-sm active:scale-[0.98] focus-visible:ring-[#EF4444]',
  ghost: 'bg-transparent text-[#002147] hover:bg-[#E4F1FF] focus-visible:ring-[#002147]',
  outline: 'bg-transparent text-[#002147] border border-slate-300 hover:bg-slate-50 focus-visible:ring-[#002147]',
};

const sizeClasses = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 py-2 text-base',
  lg: 'h-12 px-8 text-lg',
  icon: 'h-10 w-10 justify-center',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading && <Spinner size="sm" className="mr-2" />}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
