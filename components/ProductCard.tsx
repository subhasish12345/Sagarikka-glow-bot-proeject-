import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="flex-shrink-0 w-64 bg-white rounded-xl shadow-md border border-glow-100 overflow-hidden snap-center relative transition-transform hover:scale-105 duration-300">
      {product.isBestBuy && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl z-10 shadow-sm">
          ✨ Best Buy
        </div>
      )}
      
      <div className="h-40 w-full overflow-hidden bg-gray-50 relative group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
        />
      </div>
      
      <div className="p-4 flex flex-col h-auto">
        <p className="text-xs text-glow-400 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
        <h3 className="font-serif text-glow-600 text-sm font-medium leading-tight h-10 overflow-hidden mb-2">
          {product.name}
        </h3>
        
        <div className="flex items-center space-x-1 mb-3">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-xs font-medium text-gray-600">{product.rating}</span>
          <span className="text-xs text-gray-400">({(product.reviews / 1000).toFixed(1)}k)</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
           {product.benefits.slice(0, 2).map((b, i) => (
             <span key={i} className="text-[10px] bg-glow-50 text-glow-500 px-2 py-0.5 rounded-full border border-glow-100">
               {b}
             </span>
           ))}
        </div>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-glow-600">₹{product.price}</span>
          <button className="bg-glow-600 hover:bg-glow-500 text-white text-xs px-3 py-1.5 rounded-full transition-colors shadow-sm">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};