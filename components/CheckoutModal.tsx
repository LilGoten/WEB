import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

// Definimos las Props que tiene que recibir
interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  items: Array<{ name: string; price: number; quantity: number }>;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, items }) => {
  // Estado para manejar los pasos
  const [step, setStep] = useState(1);
  const [shippingData, setShippingData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    cp: '',
  });

  // Efecto para inicializar Mercado Pago (solo si el modal está abierto y estamos en el paso 2)
  useEffect(() => {
    if (isOpen && step === 2) {
      // 🚨 ATENCIÓN: Esta es una SIMULACIÓN.
      // En la vida real, necesitarías:
      // 1. Un backend que genere una 'preference_id' de Mercado Pago
      // 2. Usar esa ID para renderizar el botón de pago.
      const mp = new (window as any).MercadoPago('TU_PUBLIC_KEY', { locale: 'es-AR' });
      
      const initializeMercadoPago = () => {
        // Simulamos la creación de la preference ID para que veas dónde iría el botón
        const preferenceId = 'SIMULADO-MP-ID-12345'; 
        
        mp.wallet({
            preferenceId: preferenceId,
            container: '#wallet_container',
            label: 'Pagar con Mercado Pago',
        });
      };
      
      // Limpiamos el contenedor viejo y lo inicializamos
      const walletContainer = document.getElementById('wallet_container');
      if (walletContainer) {
        walletContainer.innerHTML = '';
        // Simulamos un pequeño delay para asegurarnos que el DOM esté listo
        setTimeout(initializeMercadoPago, 100); 
      }
    }
  }, [isOpen, step]);
  
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };
  
  const updateShippingData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingData({
      ...shippingData,
      [e.target.id.replace('input-', '')]: e.target.value,
    });
  };

  if (!isOpen) return null;
  
  // Usamos un Portal para asegurar que el modal se renderice fuera del flujo principal
  // y quede por encima de todo el contenido de la aplicación.
  return ReactDOM.createPortal(
    <div id="checkout-modal" className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-[#141414] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-brand-surface">
          <h2 className="text-xl font-bold text-white">Finalizar Compra</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><i className="fas fa-times"></i></button>
        </div>
        
        {/* Steps Container */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          
          {/* Step 1: Shipping */}
          <div id="checkout-step-1" className={`space-y-6 transition-opacity duration-300 ${step === 1 ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-brand-accent text-black font-bold flex items-center justify-center">1</div>
              <h3 className="text-lg font-bold text-white">Datos de Envío</h3>
            </div>
            
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  id="input-name" 
                  placeholder="Nombre Completo" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                  required 
                  value={shippingData.name}
                  onChange={updateShippingData}
                />
                <input 
                  type="tel" 
                  id="input-phone" 
                  placeholder="Teléfono" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                  required 
                  value={shippingData.phone}
                  onChange={updateShippingData}
                />
              </div>
              <input 
                type="text" 
                id="input-address" 
                placeholder="Dirección / Sucursal" 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                required 
                value={shippingData.address}
                onChange={updateShippingData}
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  id="input-city" 
                  placeholder="Ciudad" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                  required 
                  value={shippingData.city}
                  onChange={updateShippingData}
                />
                <input 
                  type="text" 
                  id="input-cp" 
                  placeholder="Código Postal" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                  required 
                  value={shippingData.cp}
                  onChange={updateShippingData}
                />
              </div>
              <button type="submit" className="w-full bg-brand-accent text-black font-bold py-3 rounded-xl hover:bg-[#00c04a] transition-all mt-4">
                Continuar a Pago <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </form>
          </div>
          
          {/* Step 2: Payment */}
          <div id="checkout-step-2" className={`space-y-6 transition-opacity duration-300 ${step === 2 ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-brand-accent text-black font-bold flex items-center justify-center">2</div>
              <h3 className="text-lg font-bold text-white">Resumen y Pago</h3>
            </div>
            
            <div id="order-summary" className="bg-black/30 p-4 rounded-xl space-y-2 text-sm text-gray-300 border border-white/5">
              <p className="font-bold text-white mb-2">Resumen de Pedido:</p>
              {items.map((item, index) => (
                <p key={index}>{item.name} x {item.quantity} - ${item.price.toFixed(2)}</p>
              ))}
              <p className="pt-2 border-t border-white/10">Envío a: **{shippingData.city} ({shippingData.cp})**</p>
              <p>Dirección: **{shippingData.address}**</p>
            </div>
            
            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
              <span className="text-gray-400">Total a Pagar</span>
              <span id="checkout-total" className="text-2xl font-bold text-brand-accent">${total.toFixed(2)}</span>
            </div>
            
            <div id="wallet_container" className="min-h-[50px] flex justify-center">
              {/* Aquí se renderizará el botón de Mercado Pago */}
              <div className="text-sm text-gray-500">Cargando botón de pago...</div>
            </div>
            
            <button onClick={() => setStep(1)} className="text-sm text-gray-500 hover:text-white underline w-full text-center mt-2">Volver a datos</button>
          </div>

        </div>
      </div>
    </div>,
    document.body // Esto es clave: se renderiza en el body, fuera del div #root
  );
};

export default CheckoutModal;