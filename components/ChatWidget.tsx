import React, { useState, useRef, useEffect } from 'react';
import { Message, Product, UserProfile } from '../types';
import { MessageBubble } from './MessageBubble';
import { sendMessageToGlowBot } from '../services/geminiService';

interface ChatWidgetProps {
  user: UserProfile | null;
  onSentimentUpdate: (sentiment: string) => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ user, onSentimentUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello, gorgeous! ✨ I'm GlowBot. I can help you find the perfect skincare routine or products for your skin type. What are you looking for today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');
    
    // Optimistic User Message
    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Call AI
      const userContext = user ? `${user.name}, Skin: ${user.skinType}, Concerns: ${user.concerns?.join(', ')}` : undefined;
      const response = await sendMessageToGlowBot(history, userText, userContext);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        products: response.products,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      onSentimentUpdate(response.sentiment);

    } catch (error) {
      console.error("Chat Error", error);
      const errorMsg: Message = {
        id: Date.now().toString(),
        role: 'model',
        text: "I'm feeling a bit overwhelmed right now. Please check your internet connection or API key and try again!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 bg-white/90 backdrop-blur-md border border-glow-200 rounded-full shadow-xl hover:scale-105 transition-transform duration-300 group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-glow-300 to-glow-400 flex items-center justify-center text-white text-lg shadow-inner group-hover:rotate-12 transition-transform">
            ✨
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-[10px] text-glow-500 font-bold uppercase tracking-wider">Ask GlowBot</p>
            <p className="text-xs text-gray-600">Your Beauty Advisor</p>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 sm:bottom-6 right-0 sm:right-6 w-full sm:w-[400px] h-[100dvh] sm:h-[600px] bg-[#FFF9FB] sm:rounded-3xl shadow-2xl flex flex-col z-50 border border-white/50 overflow-hidden animate-slide-up">
          
          {/* Header */}
          <div className="px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-glow-100 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-glow-300 to-glow-400 flex items-center justify-center text-white text-sm">
                ✨
              </div>
              <div>
                <h3 className="font-serif text-glow-600 font-semibold">GlowBot</h3>
                <p className="text-[10px] text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-glow-500 transition-colors p-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-glow-50/50">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            
            {isLoading && (
              <div className="flex items-center gap-2 text-glow-400 text-xs ml-4 mb-4 animate-pulse">
                 <span>GlowBot is thinking</span>
                 <span className="flex gap-0.5">
                   <span className="w-1 h-1 bg-glow-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                   <span className="w-1 h-1 bg-glow-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                   <span className="w-1 h-1 bg-glow-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                 </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-glow-100">
             <div className="relative">
               <input 
                 type="text"
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Ask about moisturizers, acne, etc..."
                 className="w-full pl-4 pr-12 py-3 bg-glow-50 border-transparent focus:border-glow-300 focus:bg-white focus:ring-0 rounded-xl text-sm transition-all placeholder:text-gray-400 text-gray-700"
               />
               <button 
                 onClick={handleSend}
                 disabled={!inputValue.trim() || isLoading}
                 className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-glow-600 text-white rounded-lg hover:bg-glow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                   <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                 </svg>
               </button>
             </div>
             <p className="text-[10px] text-center text-gray-400 mt-2">
               AI can make mistakes. Please check product details.
             </p>
          </div>
        </div>
      )}
    </>
  );
};