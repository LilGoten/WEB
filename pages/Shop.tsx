

import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { PRODUCTS } from '../data';
import { Category } from '../types';
import { Filter, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

// Inline Skeleton Component
const ProductSkeleton: React.FC = () => (
  <div className="bg-brand-surface rounded-2xl border border-white/5 overflow-hidden h-full flex flex-col">
    <div className="h-64 w-full skeleton" />
    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
      <div>
        <div className="h-3 w-20 skeleton mb-2" />
        <div className="h-6 w-3/4 skeleton" />
      </div>
      <div className="flex items-end justify-between mt-4">
        <div className="h-6 w-20 skeleton" />
        <div className="h-10 w-10 rounded-full skeleton" />
      </div>
    </div>
  </div>
);

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [sortOrder, setSortOrder] = useState<'default' | 'asc' | 'desc'>('default');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const categories: Category[] = ['Todos', 'Coleccionables', 'Hogar', 'Juguetes', 'Llaveros', 'Vasos'];

  // Simulate loading effect when filters change
  useEffect(() => {
    setIsLoading(true);
    setCurrentPage(1); // Reset page on filter change
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory, sortOrder]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    if (selectedCategory !== 'Todos') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, sortOrder]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleAddToCart = (productName: string) => {
    setToastMessage(`${productName} agregado al carrito`);
    setShowToast(true);
  };

  const changePage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-bg pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Catálogo</h1>
            <p className="text-gray-400">Encuentra la pieza perfecta o el repuesto que necesitas.</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0 space-y-8">
            {/* Category Filter */}
            <div className="bg-brand-surface border border-white/5 rounded-2xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4 text-brand-accent">
                <Filter size={20} />
                <h3 className="font-bold">Categorías</h3>
              </div>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                      selectedCategory === cat 
                      ? 'bg-brand-accent text-black font-bold shadow-[0_0_15px_rgba(0,224,85,0.2)]' 
                      : 'text-gray-400 filter-btn-hover border border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <ChevronDown size={16} /> Ordenar por
                </h3>
                <select 
                  className="w-full bg-brand-bg border border-white/10 text-gray-300 text-sm rounded-lg focus:ring-brand-accent focus:border-brand-accent block p-2.5 outline-none"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                >
                  <option value="default">Relevancia</option>
                  <option value="asc">Menor Precio</option>
                  <option value="desc">Mayor Precio</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                // Render Skeletons
                Array.from({ length: 6 }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))
              ) : (
                // Render Products
                paginatedProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart}
                  />
                ))
              )}
            </div>
            
            {!isLoading && paginatedProducts.length === 0 && (
              <div className="text-center py-20 bg-brand-surface rounded-2xl border border-white/5 border-dashed">
                <p className="text-gray-500 text-lg">No se encontraron productos en esta categoría.</p>
                <button 
                  onClick={() => setSelectedCategory('Todos')}
                  className="mt-4 text-brand-accent hover:underline"
                >
                  Ver todos los productos
                </button>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <div className="mt-12 flex justify-center items-center gap-2">
                <button 
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center border border-white/10 pagination-btn ${currentPage === 1 ? 'text-gray-600 cursor-not-allowed' : 'text-white cursor-pointer'}`}
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center border pagination-btn ${
                      currentPage === page
                      ? 'bg-brand-accent text-black font-bold border-brand-accent'
                      : 'text-white border-white/10 cursor-pointer'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button 
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center border border-white/10 pagination-btn ${currentPage === totalPages ? 'text-gray-600 cursor-not-allowed' : 'text-white cursor-pointer'}`}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Toast 
        message={toastMessage} 
        isVisible={showToast} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
};

export default Shop;