import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart } from 'lucide-react';

const GiftList = () => {
  const householdItems = [
    { 
      name: "Robot Pâtissier", 
      brand: "KitchenAid", 
      // Remplace ces liens par tes propres URLs d'images
      image: "https://lerepaireduchef.fr/wp-content/uploads/2022/12/Robot-kitchenaid-artisan-coloris-rouge-e1669890347651.jpg", 
      reserved: true 
    },
    { 
      name: "Machine à Café", 
      brand: "Nespresso", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr5FdVGr-KyrZywhwZAlOiRT5rEJ2wmDDisQ&s", 
      reserved: true 
    },
    { 
      name: "Ensemble de Casseroles", 
      brand: "Tefal", 
      image: "https://eugeneallard.com/cdn/shop/files/2_206b1c3c-65ef-44ac-91b7-e071f0ee9275.png?v=1732530535&width=2048", 
      reserved: false 
    },
    { 
      name: "Service de Table", 
      brand: "Luminarc", 
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=400&auto=format&fit=crop", 
      reserved: false 
    },
    { 
      name: "Aspirateur Robot", 
      brand: "Xiaomi", 
      image: "https://www.bfmtv.com/comparateur/wp-content/uploads/2020/10/image_1-11.jpg", 
      reserved: true 
    },
    { 
      name: "Linge de lit en Satin", 
      brand: "Carré Blanc", 
      image: "https://www.literie-a-domicile.com/16838-large_default/parure-de-lit-palace-bleu-paon-blanc-des-vosges.jpg", 
      reserved: true 
    },
  ];

  return (
    <section id="gifts" className="relative py-24 bg-[#fcfbf7] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-slate-800 mb-4">Liste de Mariage</h2>
          <p className="text-slate-500 font-serif italic text-lg">
            "Pour nous aider à bâtir notre nid douillet..."
          </p>
        </div>

        {/* Grille des cadeaux */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {householdItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className={`relative bg-white p-8 rounded-3xl border-2 transition-all ${
                item.reserved ? 'border-amber-100/60 opacity-90' : 'border-slate-100 shadow-sm'
              } flex flex-col items-center text-center`}
            >
              {/* Image via Lien URL */}
              <div className="w-full h-40 mb-6 flex items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x400?text=Image+Indisponible'; }}
                />
              </div>

              {/* Infos */}
              <h4 className="text-xl font-serif text-slate-900">{item.name}</h4>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 mb-4 font-semibold">{item.brand}</p>

              {/* Statut Réservation */}
              <div className={`p-1.5 rounded-full border ${item.reserved ? 'bg-amber-100 border-amber-300 text-amber-700' : 'border-slate-200 text-slate-200'}`}>
                <CheckCircle2 size={18} fill={item.reserved ? "currentColor" : "none"} className={item.reserved ? "text-white" : ""} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Cagnotte Digitale */}
        <div className="bg-[#1a1c20] rounded-[2.5rem] p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex w-16 h-16 bg-white/10 rounded-full items-center justify-center border border-white/20">
              <div className="w-12 h-12 bg-[#e8d5c4] rounded-full flex items-center justify-center">
                <Heart fill="#8a6c5b" className="text-[#8a6c5b]" size={20} />
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-serif text-amber-100">Cagnotte Digitale</h4>
              <p className="text-slate-400 text-sm font-light">Pour vos contributions libres via transfert direct.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="border border-white/10 bg-white/[0.02] p-6 rounded-2xl min-w-[220px] text-center backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-200 mb-2 font-bold">Airtel Money</p>
              <p className="text-xl font-mono tracking-tighter">077 00 00 00</p>
              <p className="text-[10px] text-slate-500 mt-1 italic">Nom: M. / Mme [NOM]</p>
            </div>
            <div className="border border-white/10 bg-white/[0.02] p-6 rounded-2xl min-w-[220px] text-center backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-200 mb-2 font-bold">Moov Money</p>
              <p className="text-xl font-mono tracking-tighter">066 00 00 00</p>
              <p className="text-[10px] text-slate-500 mt-1 italic">Nom: M. / Mme [NOM]</p>
            </div>
          </div>
        </div>

        {/* Message de remerciement */}
        <p className="text-center mt-12 text-slate-400 font-serif italic text-lg">
          Votre générosité nous touche profondément.
        </p>

      </div>
    </section>
  );
};

export default GiftList;