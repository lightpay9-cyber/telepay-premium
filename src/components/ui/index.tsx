import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20',
      secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
      ghost: 'bg-transparent text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-lg',
      md: 'px-4 py-2.5 text-base font-bold rounded-xl',
      lg: 'px-6 py-3.5 text-lg font-bold rounded-2xl',
    };

    const motionProps: any = {
      whileTap: { scale: 0.96, boxShadow: variant === 'primary' ? '0 0 15px rgba(37,99,235,0.4)' : 'none' },
      transition: { type: "spring", stiffness: 400, damping: 17 }
    };

    return (
      <motion.button
        ref={ref as any}
        {...motionProps}
        className={cn(
          'inline-flex items-center justify-center transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none font-bold select-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...(props as any)}
      />
    );
  }
);

interface CardProps extends HTMLMotionProps<"div"> {
  className?: string;
  children: React.ReactNode;
  isClickable?: boolean;
}

export const Card = ({ className, children, isClickable = false, ...props }: CardProps) => {
  const clickableProps: any = isClickable ? {
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
  } : {};

  return (
    <motion.div 
      className={cn(
        'bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm transition-all dark:bg-zinc-900 dark:border-zinc-800',
        isClickable && "cursor-pointer active:brightness-95",
        className
      )} 
      {...clickableProps}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
};

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full bg-zinc-50 border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all placeholder:text-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500',
        className
      )}
      {...props}
    />
  )
);

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full bg-zinc-50 border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all placeholder:text-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500 min-h-[100px] resize-none',
        className
      )}
      {...props}
    />
  )
);