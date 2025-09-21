import React from 'react';
import { cn } from '@/lib/utils';

interface QuickActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'wellness';
  className?: string;
}

export function QuickActionButton({ 
  children, 
  onClick, 
  variant = 'secondary',
  className 
}: QuickActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 hover-lift active:scale-95 border",
        {
          'bg-primary text-primary-foreground border-primary hover:bg-primary-hover shadow-lg': variant === 'primary',
          'bg-card border-card-border text-foreground hover:bg-sidebar-hover hover:border-primary/30': variant === 'secondary',
          'bg-wellness-teal/20 border-wellness-teal/30 text-wellness-teal hover:bg-wellness-teal/30': variant === 'wellness',
        },
        className
      )}
    >
      {children}
    </button>
  );
}