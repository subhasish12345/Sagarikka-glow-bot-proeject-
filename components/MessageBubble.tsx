import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { ProductCard } from './ProductCard';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.role === 'model';

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-6 animate-fade-in`}>
      <div className={`flex flex-col max-w-[85%] md:max-w-[75%] ${isBot ? 'items-start' : 'items-end'}`}>
        
        {/* Avatar / Name */}
        <div className="flex items-center mb-1 space-x-2">
          {isBot ? (
             <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-glow-300 to-glow-200 flex items-center justify-center shadow-sm">
               <span className="text-xs">✨</span>
             </div>
          ) : null}
          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
            {isBot ? 'GlowBot' : 'You'}
          </span>
        </div>

        {/* Text Bubble */}
        <div 
          className={`px-5 py-3.5 rounded-2xl shadow-sm text-sm leading-relaxed
            ${isBot 
              ? 'bg-white text-gray-700 rounded-tl-none border border-glow-100' 
              : 'bg-glow-600 text-white rounded-tr-none'
            }`}
        >
          <div className="prose prose-sm max-w-none prose-p:my-1 prose-headings:text-glow-600 prose-headings:font-serif">
             <ReactMarkdown>{message.text}</ReactMarkdown>
          </div>
        </div>

        {/* Product Carousel */}
        {isBot && message.products && message.products.length > 0 && (
          <div className="mt-4 w-full overflow-x-auto pb-4 scrollbar-hide flex gap-4 snap-x pl-1">
            {message.products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};