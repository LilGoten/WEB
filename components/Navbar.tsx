import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Box, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { toggleCart, cartCount } = useCart();
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 w-full z-40 glass-panel border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <Box className="text-black w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">LA RANA</span>
              <span className="text-[10px] tracking-widest text-gray-400 uppercase">Impresiones 3D</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-sm font-medium transition-colors ${isHome ? 'text-brand-accent' : 'text-gray-300 hover:text-white'}`}>
              INICIO
            </Link>
            <Link to="/productos" className={`text-sm font-medium transition-colors ${!isHome ? 'text-brand-accent' : 'text-gray-300 hover:text-white'}`}>
              CATÁLOGO
            </Link>
            <a href="#contacto" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              CONTACTO
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleCart}
              className="relative p-2 text-gray-300 hover:text-brand-accent transition-colors group"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-brand-accent text-black text-xs font-bold rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-gray-300 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;