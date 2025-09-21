import React from 'react';
import { MessageCircle, TrendingUp, Calendar, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface BottomNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function BottomNavigation({ activeSection, onSectionChange }: BottomNavigationProps) {
  const { t } = useLanguage();
  
  const navigationItems = [
    {
      id: 'ai-support',
      label: t('ai_support'),
      icon: MessageCircle,
      description: 'Quick chatbot access',
      activeClass: 'bg-wellness-blue/10 text-wellness-blue',
      iconBg: 'bg-wellness-blue/20'
    },
    {
      id: 'statistics',
      label: t('progress_insights'),
      icon: TrendingUp,
      description: 'Insights & reports',
      activeClass: 'bg-wellness-teal/10 text-wellness-teal',
      iconBg: 'bg-wellness-teal/20'
    },
    {
      id: 'booking',
      label: t('professional_support'),
      icon: Calendar,
      description: 'Book appointments',
      activeClass: 'bg-wellness-green/10 text-wellness-green',
      iconBg: 'bg-wellness-green/20'
    },
    {
      id: 'resources',
      label: t('resources'), 
      icon: BookOpen,
      description: 'Guides & videos',
      activeClass: 'bg-wellness-blue/10 text-wellness-blue',
      iconBg: 'bg-wellness-blue/20'
    },
    {
      id: 'peer-support',
      label: t('community'),
      icon: Users,
      description: 'Peer support',
      activeClass: 'bg-wellness-teal/10 text-wellness-teal',
      iconBg: 'bg-wellness-teal/20'
    }
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-card-border shadow-lg">
      <div className="safe-bottom">
        <div className="flex justify-around items-center px-2 py-1.5">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`
                  flex flex-col items-center justify-center p-2 rounded-2xl min-w-[68px] transition-all duration-300 hover-lift
                  ${isActive 
                    ? item.activeClass
                    : 'text-foreground/60 hover:text-foreground/80 hover:bg-card-border/30'
                  }
                `}
              >
                <div className={`
                  p-2.5 rounded-xl transition-all duration-300
                  ${isActive 
                    ? `${item.iconBg} shadow-md` 
                    : 'bg-transparent'
                  }
                `}>
                  <Icon 
                    size={22} 
                    className={`
                      transition-all duration-300
                      ${isActive ? 'scale-110' : 'scale-100'}
                    `}
                  />
                </div>
                <span className={`
                  text-xs font-medium mt-1.5 transition-all duration-300 leading-tight text-center
                  ${isActive ? 'opacity-100' : 'opacity-70'}
                `}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}