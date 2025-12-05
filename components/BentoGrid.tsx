import React from 'react';
import { Printer, CreditCard, PenTool, Truck, Zap } from 'lucide-react';

const BentoGrid = () => {
  return (
    <section className="py-24 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Por qué elegirnos?</h2>
                <div className="h-1 w-20 bg-brand-accent rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 md:h-[500px]">
                
                {/* Card 1: Bambu Lab Technology */}
                <div className="md:col-span-2 md:row-span-2 glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-brand-accent/50 transition-colors flex flex-col justify-end bg-neutral-900/50 border border-white/10">
                    <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                        <Printer size={200} className="text-white" />
                    </div>
                    
                    <div className="relative z-10">
                        <div className="p-3 bg-brand-accent/20 w-fit rounded-xl mb-4 text-brand-accent">
                            <Zap size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Tecnología Bambu Lab</h3>
                        <p className="text-gray-400 text-sm md:text-base">
                            Utilizamos impresoras de última generación para asegurar velocidades increíbles sin sacrificar la calidad superficial. Precisión dimensional de ±0.1mm.
                        </p>
                    </div>
                </div>

                {/* Card 2: Pagos */}
                <div className="md:col-span-1 md:row-span-1 glass-panel p-6 rounded-3xl flex flex-col justify-between hover:border-brand-accent/30 transition-colors bg-neutral-900/50 border border-white/10">
                    <div className="flex justify-between items-start">
                        <CreditCard className="text-brand-accent" size={28} />
                        <span className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded-full">Flexibilidad</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mt-4">Pagos Flexibles</h3>
                        <p className="text-sm text-gray-400 mt-2">Mercado Pago, Transferencia y Crypto.</p>
                    </div>
                </div>

                {/* Card 3: Diseño */}
                <div className="md:col-span-1 md:row-span-1 bg-brand-surface border border-white/10 p-6 rounded-3xl flex flex-col justify-between hover:border-brand-accent/30 transition-colors">
                     <div className="flex justify-between items-start">
                        <PenTool className="text-purple-400" size={28} />
                        <span className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded-full">Custom</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mt-4">Diseño a Medida</h3>
                        <p className="text-sm text-gray-400 mt-2">Nosotros modelamos tu idea.</p>
                    </div>
                </div>

                {/* Card 4: Envíos */}
                <div className="md:col-span-2 md:row-span-1 glass-panel p-6 rounded-3xl flex items-center justify-between group hover:border-brand-accent/30 transition-colors bg-neutral-900/50 border border-white/10">
                    <div className="max-w-[60%]">
                        <h3 className="text-xl font-bold text-white">Envíos a todo el País</h3>
                        <p className="text-sm text-gray-400 mt-1">Despachamos por Correo Argentino y Andreani.</p>
                    </div>
                    <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Truck className="text-brand-accent" size={28} />
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default BentoGrid;