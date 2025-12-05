import React from 'react';
import Rana3D from './Rana3D'; 

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-bg">
        
        {/* Fondo sutil (Grid) */}
        <div className="absolute inset-0 z-0 opacity-20" style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* COLUMNA IZQUIERDA: TEXTO */}
                <div className="text-center lg:text-left order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold mb-6 tracking-wide uppercase backdrop-blur-md">
                        <i className="fas fa-microchip"></i> Tecnología FDM Premium
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
                        Materializamos <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-emerald-600">
                            el Futuro
                        </span>
                    </h1>
                    
                    <p className="text-lg text-gray-300 mb-10 font-light max-w-lg mx-auto lg:mx-0">
                        Servicio de impresión 3D en Colón, Entre Ríos. Calidad industrial, acabados a mano y materiales técnicos.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="#contacto" className="px-8 py-4 bg-brand-accent text-black font-bold text-lg rounded-xl hover:bg-[#00c04a] transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,224,85,0.3)] flex items-center justify-center gap-2">
                            Cotizar Ahora <i className="fas fa-arrow-right"></i>
                        </a>
                        <a href="#catalogo" className="px-8 py-4 border border-white/20 text-white font-medium text-lg rounded-xl hover:bg-white/5 transition-all">
                            Ver Catálogo
                        </a>
                    </div>
                </div>

                {/* COLUMNA DERECHA: LA RANA 3D */}
                {/* Altura fija para que el Canvas tenga espacio */}
                <div className="h-[500px] lg:h-[600px] w-full order-1 lg:order-2 relative">
                    {/* Efecto de luz verde atrás de la rana */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-accent/20 blur-[100px] rounded-full pointer-events-none"></div>
                    
                    {/* AQUÍ VIVE LA RANA */}
                    <Rana3D />
                </div>

            </div>
        </div>
    </section>
  );
};

export default Hero;