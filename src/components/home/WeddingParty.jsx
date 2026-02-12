import React from 'react';
import { motion } from 'framer-motion';
import { GlassWater, Music, MapPin, Sparkles, Utensils } from 'lucide-react';

const WeddingParty = () => {
  const program = [
    { time: "19:30", event: "Cocktail de Bienvenue", icon: <GlassWater size={20} /> },
    { time: "21:00", event: "Entrée des Mariés & Dîner", icon: <Utensils size={20} /> },
    { time: "23:00", event: "Ouverture du Bal", icon: <Sparkles size={20} /> },
    { time: "00:00", event: "Gâteau des Mariés", icon: <Music size={20} /> },
  ];

  return (
    <section id="party" className="relative py-24 bg-[#0f172a] text-white overflow-hidden">
      
      {/* --- Effets de lumière "Soirée" --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Colonne Gauche : Ambiance & Thème */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-amber-400 font-bold uppercase tracking-[0.4em] text-xs">La Célébration</span>
              <h2 className="text-5xl md:text-7xl font-serif mt-4 mb-6 leading-tight">
                Soirée de <br /> <span className="italic text-amber-200">Gala</span>
              </h2>
              <p className="text-slate-400 font-light text-lg max-w-md">
                Rejoignez-nous pour une nuit magique sous les étoiles, entre élégance contemporaine et traditions sublimées.
              </p>
            </div>

            {/* Thème de couleurs */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-[2rem]">
              <h4 className="text-sm uppercase tracking-widest text-amber-400 mb-6">Dress Code & Thème</h4>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-[#0f172a] border-2 border-white/20 shadow-xl" title="Bleu Nuit" />
                  <div className="w-12 h-12 rounded-full bg-[#d4af37] border-2 border-white/20 shadow-xl" title="Or" />
                  <div className="w-12 h-12 rounded-full bg-[#faf9f6] border-2 border-white/20 shadow-xl" title="Blanc Soie" />
                </div>
                <div className="text-sm text-slate-300">
                  <p className="font-semibold text-white">Tenue de Soirée Exigée</p>
                  <p>Bleu Nuit, Or et Blanc</p>
                </div>
              </div>
            </div>

            {/* Lieu */}
            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 bg-amber-500/20 rounded-full text-amber-400">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-medium text-white">Radisson Blu Okoume Palace</p>
                <p className="text-sm">Boulevard de l'Indépendance, Libreville</p>
              </div>
            </div>
          </motion.div>

          {/* Colonne Droite : Programme de la nuit */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-b from-white/10 to-transparent p-1px rounded-[3rem]"
          >
            <div className="bg-[#1e293b]/50 backdrop-blur-2xl p-10 md:p-14 rounded-[3rem] border border-white/5">
              <h3 className="text-3xl font-serif mb-12 text-center text-amber-200">Au Programme</h3>
              
              <div className="space-y-10">
                {program.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-8 group"
                  >
                    <div className="text-amber-400 font-serif text-xl w-16">
                      {item.time}
                    </div>
                    <div className="relative flex-grow">
                      <div className="absolute left-[-2rem] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-500/20 group-hover:bg-amber-500/40 transition-colors" />
                      <div className="flex items-center gap-4">
                        <span className="text-slate-400 group-hover:text-amber-200 transition-colors">
                          {item.icon}
                        </span>
                        <p className="text-lg font-light tracking-wide text-slate-200 group-hover:text-white transition-colors">
                          {item.event}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <div className="inline-block p-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500">
                  <button className="px-8 py-3 bg-[#0f172a] rounded-full text-sm font-bold hover:bg-transparent transition-all">
                    CONFIRMER MA PRÉSENCE
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Décoration de vagues subtiles en bas */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-[100px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.43,147.3,126.21,225,110.13,252.62,104.4,284.18,79.05,321.39,56.44Z" fill="#faf9f6"></path>
        </svg>
      </div>
    </section>
  );
};

export default WeddingParty;