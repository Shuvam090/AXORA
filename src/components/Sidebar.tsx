import React from 'react';
import { Bot, BarChart3, Calendar, BookOpen, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { id: 'ai-support', label: 'AI Mental Health Support', icon: Bot },
  { id: 'statistics', label: 'Progress & Insights', icon: BarChart3 },
  { id: 'booking', label: 'Professional Support', icon: Calendar },
  { id: 'resources', label: 'Mental Health Resources', icon: BookOpen },
  { id: 'peer-support', label: 'Community Support', icon: Users },
  { id: 'admin', label: 'Admin Dashboard', icon: Settings },
];

export function Sidebar({ activeSection, onSectionChange, isOpen, onClose }: SidebarProps) {
  const handleItemClick = (section: string) => {
    onSectionChange(section);
    onClose(); // Close sidebar after selection on mobile
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 h-full w-80 max-w-[85vw] sm:max-w-80 glass-effect border-r border-card-border/30 p-6 z-50 transition-all duration-300 ease-out ${
          isOpen 
            ? 'translate-x-0 opacity-100' 
            : '-translate-x-full opacity-0'
        }`}
      >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
          </div>
        </div>
        <h1 className="text-xl font-heading font-semibold text-foreground">
          EazeMind
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 hover-lift group relative",
                isActive 
                  ? "bg-sidebar-active text-primary font-medium shadow-lg border-l-4 border-sidebar-active-border" 
                  : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-primary"
              )}
            >
              <Icon 
                size={20} 
                className={cn(
                  "transition-all duration-300",
                  isActive ? "text-primary scale-110" : "text-sidebar-foreground/70 group-hover:text-primary group-hover:scale-105"
                )}
              />
              <span 
                className="text-sm font-medium leading-5"
                style={{
                  animationDelay: isOpen ? `${navigationItems.findIndex(navItem => navItem.id === item.id) * 0.1}s` : '0s'
                }}
              >
                {item.label}
              </span>
              
              {/* Active indicator underline */}
              {isActive && (
                <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full animate-slide-in-right"></div>
              )}
            </button>
          );
        })}
      </nav>
      </div>
    </>
  );
}