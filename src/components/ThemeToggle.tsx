import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 hover:bg-sidebar-hover rounded-lg transition-all duration-300 hover-lift group relative overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        <Sun 
          size={20} 
          className={cn(
            "absolute transition-all duration-500 text-sidebar-foreground group-hover:text-primary",
            theme === 'light' ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-75"
          )} 
        />
        <Moon 
          size={20} 
          className={cn(
            "absolute transition-all duration-500 text-sidebar-foreground group-hover:text-primary",
            theme === 'dark' ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
          )} 
        />
      </div>
    </button>
  );
}