import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroImage from "../../assets/fi3.jpg";

const Hero = () => {
  const { scrollY } = useScroll();
  
  const yImage = useTransform(scrollY, [0, 500], [0, 80]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf9f6]">
      
      {/* --- BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#fff1eb_0%,_#ace0f9_100%)] opacity-20" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-rose-100/50 blur-[120px]"
        />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")` }} />
      </div>

      {/* --- CONTENU --- */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6 pt-20">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Colonne Gauche : Texte */}
          <motion.div style={{ opacity }} className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-100"
            >
              <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-900 text-[10px] tracking-[0.4em] uppercase font-semibold">
                15 Juin 2025
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-serif text-slate-900 leading-tight">
              Claudin <br /> 
              <span className="text-amber-600/80 italic font-light">&</span> Molly
            </h1>

            <p className="text-slate-500 text-base md:text-lg max-w-sm font-light leading-relaxed">
              Le début de notre "pour toujours". Nous avons hâte de partager ce moment précieux avec vous.
            </p>

            <div className="pt-4">
              <button className="group relative px-8 py-3 bg-slate-900 text-white text-sm rounded-full overflow-hidden transition-all hover:pr-12">
                <span className="relative z-10">Confirmer ma présence</span>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">→</span>
              </button>
            </div>
          </motion.div>

          {/* Colonne Droite : Image Réduite */}
          <div className="relative flex justify-center lg:justify-end">
            
            {/* DATE MONUMENTALE - Ajustée pour mieux entourer le petit conteneur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
              <span className="text-[15rem] md:text-[22rem] font-serif font-black text-slate-900/[0.03] leading-none">
                15
              </span>
            </div>

            {/* CONTENEUR IMAGE RÉDUIT (max-w-sm au lieu de max-w-lg) */}
            <motion.div 
              style={{ y: yImage }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative z-10 w-full max-w-[320px] md:max-w-sm"
            >
              <div className="relative rounded-t-full rounded-b-2xl overflow-hidden border-[8px] border-white shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Thomas & Grace" 
                  className="w-full aspect-[3/4] object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                />
                
                {/* Overlay dégradé doux sur l'image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              {/* Badge flottant plus discret */}
              <div className="absolute -bottom-6 -right-4 bg-white shadow-lg p-5 rounded-xl border border-slate-50">
                <div className="text-center">
                  <p className="text-xs text-amber-600 font-bold uppercase tracking-tighter">Samedi</p>
                  <p className="text-3xl font-serif text-slate-900">15</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Juin 2025</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Ligne de décoration latérale */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-amber-200 to-transparent" />
          <span className="rotate-90 text-[10px] tracking-[0.5em] text-amber-400 uppercase">Libreville</span>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-amber-200 to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default Hero;