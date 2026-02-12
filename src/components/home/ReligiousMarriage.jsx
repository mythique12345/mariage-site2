import React from 'react';
import { motion } from 'framer-motion';
import { Church, Bell, Music, Heart } from 'lucide-react';

const ReligiousMarriage = () => {
  return (
    <section id="religious" className="relative py-24 bg-[#fffdfa] overflow-hidden">
      
      {/* --- Décoration de fond spirituelle --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-50/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* En-tête */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-amber-100 opacity-20" />
              <div className="relative p-5 bg-white rounded-full shadow-xl border border-amber-50">
                <Church className="text-amber-600" size={40} strokeWidth={1} />
              </div>
            </div>
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">
            La Bénédiction Nuptiale
          </h2>
          <p className="text-amber-700/70 font-serif italic text-xl max-w-2xl mx-auto">
            "Ce que Dieu a uni, que l'homme ne le sépare pas."
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Carte 1 : Le Lieu */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[3rem] shadow-sm border border-amber-100/50 text-center hover:shadow-xl transition-shadow"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
                <Bell size={24} />
              </div>
            </div>
            <h4 className="text-xl font-serif text-slate-900 mb-4">La Cérémonie</h4>
            <p className="text-slate-500 font-light leading-relaxed">
              Nous nous dirons "Oui" devant Dieu à la <br />
              <span className="font-semibold text-slate-800">Paroisse Saint-André</span> <br />
              de Libreville.
            </p>
          </motion.div>

          {/* Carte 2 : Le Programme (Centrale et mise en avant) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900 text-white p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Heart size={120} fill="white" />
            </div>
            <div className="relative z-10 text-center">
              <h4 className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-8">Déroulement</h4>
              <div className="space-y-8">
                <div>
                  <p className="text-3xl font-serif italic">15:30</p>
                  <p className="text-slate-300 text-sm uppercase tracking-tighter mt-1">Entrée de la mariée</p>
                </div>
                <div className="w-8 h-px bg-amber-400/30 mx-auto" />
                <div>
                  <p className="text-3xl font-serif italic">16:00</p>
                  <p className="text-slate-300 text-sm uppercase tracking-tighter mt-1">Échange des vœux</p>
                </div>
                <div className="w-8 h-px bg-amber-400/30 mx-auto" />
                <div>
                  <p className="text-3xl font-serif italic">17:00</p>
                  <p className="text-slate-300 text-sm uppercase tracking-tighter mt-1">Photos & Sortie</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Carte 3 : Les Choeurs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-white p-10 rounded-[3rem] shadow-sm border border-amber-100/50 text-center hover:shadow-xl transition-shadow"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
                <Music size={24} />
              </div>
            </div>
            <h4 className="text-xl font-serif text-slate-900 mb-4">L'Ambiance</h4>
            <p className="text-slate-500 font-light leading-relaxed">
              La messe sera animée par la chorale <br />
              <span className="font-semibold text-slate-800">Les Anges du Ciel</span> <br />
              pour un moment de grâce pure.
            </p>
          </motion.div>

        </div>

        {/* Note de bas de page */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm flex items-center justify-center gap-2 italic">
            <span className="w-10 h-[1px] bg-slate-200" />
            Veuillez respecter le silence et le caractère sacré du lieu
            <span className="w-10 h-[1px] bg-slate-200" />
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReligiousMarriage;