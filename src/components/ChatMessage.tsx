import React from 'react';
import { cn } from '@/lib/utils';
import aiAvatar from '@/assets/ai-avatar.jpg';

interface ChatMessageProps {
  message: string;
  isUser?: boolean;
  isTyping?: boolean;
  delay?: number;
}

export function ChatMessage({ message, isUser = false, isTyping = false, delay = 0 }: ChatMessageProps) {
  const [visible, setVisible] = React.useState(!delay);
  const [showTyping, setShowTyping] = React.useState(false);

  React.useEffect(() => {
    if (delay) {
      const timer = setTimeout(() => {
        setVisible(true);
        if (isTyping) {
          setShowTyping(true);
          setTimeout(() => setShowTyping(false), 1500);
        }
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [delay, isTyping]);

  if (!visible) return null;

  return (
    <div className={cn(
      "flex gap-3 animate-fade-in-up",
      isUser ? "flex-row-reverse" : "flex-row"
    )}>
      {/* Professional AI Avatar */}
      {!isUser && (
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-wellness-teal/20 border-2 border-primary/20 flex items-center justify-center shadow-sm">
            <img
              src={aiAvatar}
              alt="EazeMind Assistant"
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        </div>
      )}

      {/* User Avatar Placeholder */}
      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-wellness-green/20 to-wellness-blue/20 border-2 border-wellness-green/30 flex items-center justify-center shadow-sm">
            <div className="w-8 h-8 rounded-full bg-wellness-green/40 flex items-center justify-center">
              <span className="text-white text-sm font-medium">You</span>
            </div>
          </div>
        </div>
      )}

      {/* Professional Message Bubble */}
      <div className={cn(
        "max-w-[75%] px-4 py-3 rounded-2xl transition-all duration-300",
        isUser 
          ? "bg-primary text-primary-foreground rounded-br-md ml-8 shadow-md hover:shadow-lg" 
          : "bg-card text-foreground rounded-bl-md border border-card-border/30 shadow-sm hover:shadow-md backdrop-blur-sm"
      )}>
        {showTyping ? (
          <div className="flex gap-1 py-1">
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        ) : (
          <p className="text-sm leading-relaxed font-body">{message}</p>
        )}
      </div>
    </div>
  );
}