import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { ChatMessage } from '@/components/ChatMessage';
import { QuickActionButton } from '@/components/QuickActionButton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import chatIcon from '@/assets/chat-icon.png';

interface Message {
  message: string;
  isUser: boolean;
  isTyping?: boolean;
  delay?: number;
}

const initialMessages: Message[] = [
  { message: "I'm here to provide immediate support and guidance. What's on your mind?", isUser: false, isTyping: true, delay: 500 },
  { message: "You can ask me anything, or choose from these options:", isUser: false, delay: 2000 },
];

const quickActions = [
  "I'm feeling overwhelmed",
  "I need help with stress",
  "I'm having trouble sleeping"
];

export function AISupport() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = { message: text, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Call Gemini API through Supabase edge function
      const { data, error } = await supabase.functions.invoke('chat-with-gemini', {
        body: { message: text }
      });

      if (error) {
        console.error('Error calling Gemini API:', error);
        throw new Error(error.message || 'Failed to get AI response');
      }

      const aiResponse = data?.response || data?.fallbackResponse || "I'm here to support you. Could you share more about what's on your mind?";
      const aiMessage: Message = { message: aiResponse, isUser: false, isTyping: true };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Show error toast
      toast({
        title: "Connection Error",
        description: "Unable to connect to AI assistant. Please try again.",
        variant: "destructive",
      });

      // Add fallback message
      const fallbackMessage: Message = { 
        message: "I'm experiencing some technical difficulties right now, but I'm still here for you. Please try again, or feel free to share what's on your mind and I'll do my best to help.", 
        isUser: false, 
        isTyping: true 
      };
      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Professional Header */}
      <div className="text-center py-8 mb-6">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <img 
              src={chatIcon} 
              alt="EazeMind Support"
              className="w-16 h-16 floating-animation opacity-90 rounded-full"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-wellness-green rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          How can I support you today?
        </h1>
        <p className="text-foreground/70 max-w-md mx-auto text-sm">
          I'm here to listen and provide guidance for your mental health journey. 💙
        </p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-hidden pb-4">
        <div className="max-w-4xl mx-auto px-6">
          {/* Messages */}
          <ScrollArea className="h-80 mb-6">
            <div className="space-y-4 pr-4">
              {messages.map((msg, index) => (
                <ChatMessage 
                  key={index}
                  message={msg.message}
                  isUser={msg.isUser}
                  isTyping={msg.isTyping}
                  delay={msg.delay}
                />
              ))}
              {isLoading && (
                <ChatMessage 
                  message=""
                  isUser={false}
                  isTyping={true}
                />
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {quickActions.map((action, index) => (
              <QuickActionButton
                key={index}
                onClick={() => handleQuickAction(action)}
                variant="wellness"
              >
                {action}
              </QuickActionButton>
            ))}
          </div>

          {/* Professional Chat Input - Mental Health Support Style */}
          <div className="sticky bottom-0 bg-gradient-to-t from-background via-background to-transparent pt-4 pb-2">
            <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
              <div className="flex gap-3 p-4 bg-card rounded-2xl border border-card-border shadow-xl backdrop-blur-sm ring-1 ring-primary/10">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Share what's on your mind..."
                  className="flex-1 bg-transparent border-0 outline-none text-foreground placeholder:text-foreground/50 text-base px-3 py-3 focus:ring-2 focus:ring-primary/20 rounded-lg min-h-[44px]"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="p-3 bg-gradient-to-r from-primary to-wellness-teal text-primary-foreground rounded-xl hover:from-primary-hover hover:to-wellness-teal/90 transition-all duration-300 hover-lift disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 shadow-md min-w-[50px] min-h-[50px] flex items-center justify-center"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}