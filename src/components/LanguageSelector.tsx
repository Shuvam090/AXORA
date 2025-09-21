import React, { useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage, languages } from '@/contexts/LanguageContext';

export function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLanguage, setLanguage } = useLanguage();

  const handleLanguageSelect = (language: typeof languages[0]) => {
    setLanguage(language);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 hover:bg-sidebar-hover rounded-lg transition-all duration-300 hover-lift group"
      >
        <Globe 
          size={20} 
          className="text-sidebar-foreground group-hover:text-primary transition-colors" 
        />
        <span className="text-sm font-medium text-sidebar-foreground group-hover:text-primary transition-colors hidden lg:block">
          {currentLanguage.flag}
        </span>
        <ChevronDown 
          size={16} 
          className={cn(
            "text-sidebar-foreground group-hover:text-primary transition-all duration-200 hidden lg:block",
            isOpen && "rotate-180"
          )} 
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown - Professional Mental Health Style */}
          <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-card-border rounded-xl shadow-lg z-50 backdrop-blur-sm overflow-hidden">
            <div className="p-1">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageSelect(language)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-left hover-lift",
                    currentLanguage.code === language.code
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "hover:bg-sidebar-hover text-foreground"
                  )}
                >
                  <span className="text-lg">{language.flag}</span>
                  <span className="font-medium text-sm">{language.name}</span>
                  {currentLanguage.code === language.code && (
                    <span className="ml-auto text-primary text-sm font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}