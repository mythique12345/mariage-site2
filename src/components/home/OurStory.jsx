import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OurStory = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const timeline = [
    {
      year: "2019",
      title: "Notre Rencontre",
      shortDescription: "Un regard échangé lors d'un mariage d'amis à Libreville...",
      fullDescription: "C'était un samedi ensoleillé. Entre les rires et la musique, nos regards se sont croisés. Ce qui ne devait être qu'une simple rencontre fortuite s'est transformé en une discussion passionnée qui a duré toute la soirée. Ce jour-là, nous avons compris que quelque chose de spécial venait de naître.",
      icon: "✨",
      color: "from-amber-200 to-amber-400"
    },
    {
      year: "2020",
      title: "Premier Rendez-vous",
      shortDescription: "Un dîner romantique au bord de la mer...",
      fullDescription: "Le clapotis des vagues en fond sonore, nous avons partagé notre premier repas officiel. Les heures ont défilé comme des minutes. Nous avons refait le monde, partagé nos rêves et nos peurs les plus profondes. Quand le restaurant a fermé ses portes, nous savions déjà qu'il y en aurait beaucoup d'autres.",
      icon: "💕",
      color: "from-rose-200 to-rose-400"
    },
    {
      year: "2024",
      title: "La Grande Demande",
      shortDescription: "Lors d'un coucher de soleil magique sur la plage...",
      fullDescription: "Le ciel était teinté de violet et d'orange. Le cœur battant, Thomas a posé un genou à terre sur le sable chaud de la Sablière. Dans un souffle, Grace a dit 'Oui', scellant ainsi une promesse faite de complicité et d'amour éternel devant l'immensité de l'océan.",
      icon: "💍",
      color: "from-amber-300 to-rose-300"
    }
  ];

  return (
    <section id="story" className="relative py-24 overflow-hidden bg-[#faf9f6]">
      
      {/* Background Decor - Similaire au Hero */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-amber-50/50 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-rose-50/50 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* En-tête de section */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 border border-amber-200 bg-amber-50/50 rounded-full mb-4"
          >
            <span className="text-amber-800 text-xs tracking-[0.3em] uppercase font-medium">
              Le chemin parcouru
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">
            Notre Histoire
          </h2>
          <div className="w-20 h-0.5 bg-amber-200 mx-auto" />
          <p className="mt-4 text-slate-500 font-light italic">Cliquez sur les moments pour découvrir les détails</p>
        </div>

        <div className="relative">
          {/* Ligne centrale élégante */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-200 to-transparent hidden lg:block" />

          <div className="space-y-16">
            {timeline.map((item, index) => {
              const isExpanded = expandedIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Carte descriptive */}
                  <div className="w-full lg:w-5/12">
                    <motion.div
                      layout
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="cursor-pointer relative bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-amber-100 transition-all duration-500"
                    >
                      <div className="flex items-center gap-5 mb-6">
                        <span className={`text-2xl p-4 rounded-2xl bg-gradient-to-br ${item.color} shadow-inner`}>
                          {item.icon}
                        </span>
                        <div>
                          <span className="text-amber-600 text-xs font-bold tracking-[0.2em] uppercase">{item.year}</span>
                          <h3 className="text-2xl text-slate-900 font-serif">{item.title}</h3>
                        </div>
                      </div>

                      <div className="text-slate-600 font-light text-lg leading-relaxed overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={isExpanded ? 'full' : 'short'}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            {isExpanded ? item.fullDescription : item.shortDescription}
                          </motion.p>
                        </AnimatePresence>
                      </div>

                      <motion.div 
                        className="mt-6 text-amber-600 text-sm font-medium flex items-center gap-2"
                        animate={{ x: isExpanded ? 5 : 0 }}
                      >
                        <span className="w-8 h-[1px] bg-amber-200" />
                        {isExpanded ? "Réduire" : "Lire l'histoire"}
                      </motion.div>

                      {/* Chiffre en arrière-plan discret */}
                      <div className={`absolute top-6 ${index % 2 === 0 ? 'right-8' : 'left-8'} opacity-[0.05] text-7xl font-serif font-bold text-slate-900 pointer-events-none`}>
                        0{index + 1}
                      </div>
                    </motion.div>
                  </div>

                  {/* Point de la Timeline (Point doré) */}
                  <div className="hidden lg:flex w-2/12 justify-center relative">
                    <motion.div 
                      animate={{ 
                        scale: isExpanded ? 1.4 : 1, 
                        backgroundColor: isExpanded ? "#d97706" : "#fcd34d" 
                      }}
                      className="w-5 h-5 rounded-full border-4 border-white z-10 shadow-lg" 
                    />
                  </div>

                  <div className="hidden lg:block w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Décoration finale bas de section */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  );
};

export default OurStory;