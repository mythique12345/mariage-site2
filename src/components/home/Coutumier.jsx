import React from 'react';
import { motion } from 'framer-motion';

// Importe tes images de pagnes ici
// Assure-toi que ces chemins sont corrects par rapport à ton projet
import pagneMariéeImage from "../../assets/pp2.png"; // REMPLACE PAR L'IMAGE DU PAGNE DE LA MARIÉE
import pagneMariéImage from "../../assets/pp.png";   // REMPLACE PAR L'IMAGE DU PAGNE DU MARIÉ

const Coutumier = () => {
  const traditions = {
    mariee: {
      ethnie: "Fang (Ekang)",
      clan: "Essamekodjong",
      couleurs: "Rouge terre, Marron et Or",
      pagne: "Raphia moderne et Wax Ogoulou",
      symbole: "La droiture et la transmission"
    },
    marie: {
      ethnie: "Punu (Bapunu)",
      clan: "Dibandji",
      couleurs: "Blanc crème, Jaune safran et Noir",
      pagne: "Pagne Tissé et Wax aux motifs géométriques",
      symbole: "La sagesse et la protection"
    }
  };

  return (
    <section className="relative py-24 bg-[#fdfcfb] overflow-hidden">
      {/* Texture de fond subtile (Motif Wax) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/african-prints.png")` }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* En-tête de section */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-[#5d4037] mb-4"
          >
            Le Mariage Coutumier
          </motion.h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full" />
          <p className="mt-6 text-slate-600 font-light italic max-w-2xl mx-auto">
            "Quand deux fleuves se rencontrent, ils ne forment qu'un seul lit." 
            Découvrez l'alliance de nos racines et de nos clans.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Côté Mariée - Fang */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-red-700 flex flex-col h-full"
          >
            <span className="text-red-700 font-bold uppercase tracking-widest text-xs">Côté Mariée</span>
            <h3 className="text-3xl font-serif mt-2 mb-6 text-slate-900">Famille {traditions.mariee.ethnie}</h3>
            
            <ul className="space-y-6 text-slate-700 flex-grow">
              <li className="flex gap-4">
                <span className="text-red-700 font-serif text-xl">01.</span>
                <div>
                  <p className="font-semibold">Le Clan (Ayon)</p>
                  <p className="text-sm text-slate-500">{traditions.mariee.clan}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-red-700 font-serif text-xl">02.</span>
                <div>
                  <p className="font-semibold">Parure Traditionnelle</p>
                  <p className="text-sm text-slate-500">
                    La mariée portera le <span className="text-red-800 font-medium">{traditions.mariee.pagne}</span> dominant de {traditions.mariee.couleurs}.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-red-700 font-serif text-xl">03.</span>
                <div>
                  <p className="font-semibold">Signification</p>
                  <p className="text-sm text-slate-500">{traditions.mariee.symbole}</p>
                </div>
              </li>
            </ul>

            {/* Image du pagne de la mariée */}
            <div className="mt-8 relative w-full aspect-video rounded-xl overflow-hidden shadow-inner border border-gray-100">
              <img 
                src={pagneMariéeImage} 
                alt="Pagne de la Mariée" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white font-medium text-sm">Pagne {traditions.mariee.ethnie}</p>
            </div>
          </motion.div>

          {/* Côté Marié - Punu */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-lg border-r-8 border-amber-500 flex flex-col h-full"
          >
            <span className="text-amber-600 font-bold uppercase tracking-widest text-xs">Côté Marié</span>
            <h3 className="text-3xl font-serif mt-2 mb-6 text-slate-900">Famille {traditions.marie.ethnie}</h3>
            
            <ul className="space-y-6 text-slate-700 flex-grow">
              <li className="flex gap-4">
                <span className="text-amber-600 font-serif text-xl">01.</span>
                <div>
                  <p className="font-semibold">Le Clan (Kanda)</p>
                  <p className="text-sm text-slate-500">{traditions.marie.clan}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-amber-600 font-serif text-xl">02.</span>
                <div>
                  <p className="font-semibold">Parure Traditionnelle</p>
                  <p className="text-sm text-slate-500">
                    Le marié arborera les couleurs {traditions.marie.couleurs} avec des motifs du clan {traditions.marie.clan}.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-amber-600 font-serif text-xl">03.</span>
                <div>
                  <p className="font-semibold">Signification</p>
                  <p className="text-sm text-slate-500">{traditions.marie.symbole}</p>
                </div>
              </li>
            </ul>

            {/* Image du pagne du marié */}
            <div className="mt-8 relative w-full aspect-video rounded-xl overflow-hidden shadow-inner border border-gray-100">
              <img 
                src={pagneMariéImage} 
                alt="Pagne du Marié" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white font-medium text-sm">Pagne {traditions.marie.ethnie}</p>
            </div>
          </motion.div>
        </div>

        {/* Détails Logistiques */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#5d4037] text-white rounded-[2rem] p-10 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center items-center relative z-10">
            <div>
              <p className="text-amber-200 uppercase text-xs tracking-widest mb-2">Lieu du Cérémonial</p>
              <p className="text-xl font-serif">Résidence Familiale, Akanda</p>
              <p className="text-sm text-amber-100/60">Libreville, Gabon</p>
            </div>
            <div className="border-y md:border-y-0 md:border-x border-white/10 py-6">
              <p className="text-amber-200 uppercase text-xs tracking-widest mb-2">Heure de la Dot</p>
              <p className="text-4xl font-serif">14:00</p>
              <p className="text-sm text-amber-100/60">Arrivée des délégations</p>
            </div>
            <div>
              <p className="text-amber-200 uppercase text-xs tracking-widest mb-2">Dress Code</p>
              <p className="text-xl font-serif">Tenue Traditionnelle</p>
              <p className="text-sm text-amber-100/60">Recommandée</p>
            </div>
          </div>
          
          {/* Décoration de fond du cadre */}
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L1 21h22L12 2zm0 3.45l8.27 14.3H3.73L12 5.45z"/>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Coutumier;