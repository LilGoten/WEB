import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingCart } from 'lucide-react';

const CartSidebar: React.FC = () => {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, cartTotal } = useCart();

  const handleCheckout = () => {
    const phoneNumber = "5493447000000"; // Replace with actual number
    let message = "*Nueva Orden Web - La Rana 3D*\n\nHola! Quiero pedir lo siguiente:\n\n";
    
    cart.forEach(item => {
      message += `- ${item.quantity}x ${item.name} ($${item.price.toLocaleString()})\n`;
    });
    
    message += `\n*Total Estimado: $${cartTotal.toLocaleString()}*\n\nMis datos de envío:`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={toggleCart}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-brand-surface border-l border-brand-border z-50 transform transition-transform duration-300 ease-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-brand-border">
            <h2 className="text-xl font-bold font-sans text-brand-text flex items-center gap-2">
              <ShoppingCart className="text-brand-accent w-5 h-5" />
              Tu Carrito
            </h2>
            <button onClick={toggleCart} className="text-gray-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-60">
                <ShoppingCart size={64} className="mb-4 text-brand-accent" />
                <p className="text-lg">Tu carrito está vacío</p>
                <p className="text-sm">¡Agregá algo increíble!</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-black/30 border border-brand-border">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-medium text-brand-text text-sm line-clamp-1">{item.name}</h3>
                      <p className="text-brand-accent font-bold mt-1">${item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-3 bg-brand-bg rounded-lg p-1 border border-brand-border">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 hover:text-brand-accent transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-xs font-mono w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 hover:text-brand-accent transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-brand-border bg-brand-surface">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400">Total</span>
                <span className="text-2xl font-bold text-brand-text">${cartTotal.toLocaleString()}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-brand-accent hover:bg-[#00c04a] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle size={20} />
                Pedir por WhatsApp
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">
                Te redirigiremos a WhatsApp para coordinar el pago y envío.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;