

import React, { useState } from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (name: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { addToCart } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    onAddToCart(product.name);
  };

  return (
    <div className="group relative bg-brand-surface rounded-2xl border border-white/5 overflow-hidden hover:-translate-y-1 transition-all duration-300 neon-shadow h-full flex flex-col">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10 bg-brand-accent text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {product.badge}
        </div>
      )}

      {/* Image */}
      <div className="h-64 overflow-hidden relative bg-brand-surface/50">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
        <img 
          src={product.image} 
          alt={product.name} 
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transform group-hover:scale-110 transition-all duration-700 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wider">{product.category}</span>
          <h3 className="text-lg font-bold text-white mt-1 group-hover:text-brand-accent transition-colors">
            {product.name}
          </h3>
        </div>
        
        <div className="flex items-end justify-between mt-4">
          <span className="text-xl font-medium text-brand-accent">
            ${product.price.toLocaleString()}
          </span>
          <button 
            onClick={handleAdd}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-accent hover:text-black flex items-center justify-center text-white transition-colors"
            aria-label="Agregar al carrito"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;