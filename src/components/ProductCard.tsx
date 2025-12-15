import React from 'react';
import type { Product } from '../types';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleQuote = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking button
    // WhatsApp URL format: https://wa.me/<number>?text=<message>
    const message = `Hola! Me interesa el producto "${product.name}" que vi en la web.`;
    const whatsappUrl = `https://wa.me/56912345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Link to={`/producto/${product.id}`} className="block h-full">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group border border-gray-100 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.isNew && (
            <span className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              NUEVO
            </span>
          )}
        </div>
        
        <div className="p-4 space-y-3 flex flex-col flex-grow">
          <div className="space-y-1 flex-grow">
            <p className="text-xs text-primary font-semibold uppercase tracking-wide">
              {product.category}
            </p>
            <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-2 min-h-[2.5rem]">
              {product.description}
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between mt-auto">
            <div className="text-lg font-bold text-gray-900">
              {product.price ? `$${product.price.toLocaleString('es-CL')}` : 'A cotizar'}
            </div>
            <button 
              onClick={handleQuote}
              className="flex items-center space-x-2 bg-gray-900 hover:bg-primary text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors z-10 relative"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Pedir</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
