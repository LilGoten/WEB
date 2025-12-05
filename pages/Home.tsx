import React from 'react';
import Hero from '../components/Hero'; // El Hero ya incluye la Rana
import BentoGrid from '../components/BentoGrid';
import { Layers, Thermometer, Box } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-brand-bg min-h-screen w-full overflow-x-hidden">
      
      {/* 1. HERO (Con Rana 3D integrada) */}
      <Hero />
      
      {/* 2. SERVICIOS (BENTO GRID) */}
      <BentoGrid />
      
      {/* 3. GUÍA DE MATERIALES */}
      <section id="catalogo" className="py-24 bg-brand-surface relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Guía de Materiales</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Seleccionamos los mejores polímeros para cada aplicación específica.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl border border-white/10 bg-brand-bg/50 backdrop-blur-sm group hover:border-brand-accent/50 transition-colors">
              <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform"><Box size={32} /></div>
              <h3 className="text-2xl font-bold text-white mb-2">PLA Premium</h3>
              <p className="text-gray-400 mb-4">Ideal para figuras decorativas y maquetas. Acabado brillante.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                 <li className="flex items-center gap-2">✓ Biodegradable</li>
                 <li className="flex items-center gap-2">✓ Alta definición</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-brand-bg/50 backdrop-blur-sm group hover:border-brand-accent/50 transition-colors">
              <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform"><Thermometer size={32} /></div>
              <h3 className="text-2xl font-bold text-white mb-2">PETG Técnico</h3>
              <p className="text-gray-400 mb-4">Piezas mecánicas, soporta temperatura y sol directo.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                 <li className="flex items-center gap-2">✓ Resistente UV</li>
                 <li className="flex items-center gap-2">✓ Soporta 80°C</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-brand-bg/50 backdrop-blur-sm group hover:border-brand-accent/50 transition-colors">
              <div className="w-14 h-14 bg-pink-500/20 rounded-xl flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform"><Layers size={32} /></div>
              <h3 className="text-2xl font-bold text-white mb-2">TPU Flex</h3>
              <p className="text-gray-400 mb-4">Material elástico e irrompible. Tipo caucho.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                 <li className="flex items-center gap-2">✓ Flexible</li>
                 <li className="flex items-center gap-2">✓ Indestructible</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACTO */}
      <section id="contacto" className="py-24 relative bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Empecemos tu proyecto</h2>
                    <p className="text-gray-400 mb-8 text-lg">¿Tenés una duda o un archivo listo para imprimir? Escribinos.</p>
                    <div className="flex flex-col gap-4">
                        <a href="https://wa.me/5493447433417" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group">
                            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 font-bold text-xl group-hover:scale-110 transition-transform"><i className="fab fa-whatsapp"></i></div>
                            <div>
                                <h4 className="text-white font-bold">WhatsApp</h4>
                                <p className="text-gray-400 text-sm">3447-433417</p>
                            </div>
                        </a>
                        <a href="mailto:laranaimpresiones3d@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group">
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold text-xl group-hover:scale-110 transition-transform"><i className="fas fa-envelope"></i></div>
                            <div>
                                <h4 className="text-white font-bold">Email</h4>
                                <p className="text-gray-400 text-sm">laranaimpresiones3d@gmail.com</p>
                            </div>
                        </a>
                    </div>
                </div>
                
                {/* Formulario Simulado */}
                <div className="glass-panel p-8 rounded-3xl border border-white/10 bg-brand-surface/50">
                     <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado (Simulado)'); }}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs text-gray-500 uppercase tracking-wide mb-1 block">Nombre</label>
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" placeholder="Tu nombre" />
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 uppercase tracking-wide mb-1 block">Email</label>
                                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" placeholder="tu@email.com" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase tracking-wide mb-1 block">Mensaje</label>
                            <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent resize-none transition-colors" placeholder="Contanos tu idea..."></textarea>
                        </div>
                        <button className="w-full bg-brand-accent text-black font-bold py-4 rounded-xl hover:bg-[#00c04a] transition-all transform hover:scale-[1.02]">
                            Enviar Mensaje <i className="fas fa-paper-plane ml-2"></i>
                        </button>
                     </form>
                </div>
            </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-black py-12 border-t border-white/10 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
                <span className="text-white font-bold text-lg mr-2">LA RANA</span>
                <span className="text-brand-accent font-bold text-lg">3D</span>
                <p className="text-xs mt-1">© 2024 Colón, Entre Ríos.</p>
            </div>
            <div className="flex gap-4">
                <a href="https://instagram.com/laranaimpresiones3d" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-accent hover:text-black transition-all"><i className="fab fa-instagram"></i></a>
                <a href="https://tiktok.com/@laranaimpresiones3d" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-accent hover:text-black transition-all"><i className="fab fa-tiktok"></i></a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;