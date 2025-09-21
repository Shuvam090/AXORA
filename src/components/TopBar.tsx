import React from 'react';
import { Menu, X, BarChart3, HelpCircle } from 'lucide-react';
import userAvatar from '@/assets/user-avatar.jpg';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';

interface TopBarProps {
  currentSection: string;
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

const sectionTitles = {
  'ai-support': 'AI Mental Health Support',
  'statistics': 'Progress & Insights',
  'booking': 'Professional Support',
  'resources': 'Mental Health Resources',
  'peer-support': 'Community Support',
  'admin': 'Admin Dashboard',
};

export function TopBar({ currentSection, onMenuToggle, isMenuOpen }: TopBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 h-16 glass-effect border-b border-card-border/30 px-6 flex items-center justify-between z-30">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuToggle}
          className="p-2 hover:bg-sidebar-hover rounded-lg transition-all duration-300 hover-lift group"
        >
          <div className="relative w-5 h-5">
            <Menu 
              size={20} 
              className={cn(
                "absolute transition-all duration-300 text-sidebar-foreground group-hover:text-primary",
                isMenuOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
              )} 
            />
            <X 
              size={20} 
              className={cn(
                "absolute transition-all duration-300 text-sidebar-foreground group-hover:text-primary",
                isMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-75"
              )} 
            />
          </div>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </div>
          </div>
          <h2 className="text-lg font-heading font-semibold text-foreground">
            EazeMind
          </h2>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <LanguageSelector />

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Help Icon */}
        <button className="p-2 hover:bg-sidebar-hover rounded-lg transition-all duration-300 hover-lift group">
          <HelpCircle 
            size={20} 
            className="text-sidebar-foreground group-hover:text-primary transition-colors" 
          />
        </button>

        {/* User Avatar */}
        <div className="relative">
          <img
            src={userAvatar}
            alt="User Avatar"
            className="w-9 h-9 rounded-full object-cover border-2 border-card-border hover:border-primary transition-all duration-300 hover-lift cursor-pointer"
          />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-wellness-green rounded-full border-2 border-white"></div>
        </div>
      </div>
    </div>
  );
}