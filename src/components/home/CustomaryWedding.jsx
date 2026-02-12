import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomaryWedding = () => {
  const [activeTab, setActiveTab] = useState('traditions');

  // Informations sur les ethnies
  const ethnicInfo = {
    groom: {
      name: "Thomas",
      ethnie: "Fang",
      clan: "Clan Essono",
      description: "Les Fang sont l'un des groupes ethniques les plus importants du Gabon. Reconnus pour leur riche tradition orale et leur art sculptural.",
      traditions: [
        "Dot (Nsua) : Échange symbolique entre familles",
        "Bénédiction des ancêtres",
        "Partage du vin de palme"
      ],
      color: "#8B4513",
      colorName: "Brun Terre"
    },
    bride: {
      name: "Grace",
      ethnie: "Punu",
      clan: "Clan Moussavou",
      description: "Les Punu sont célèbres pour leurs masques blancs Okuyi et leur savoir-faire artisanal. Culture riche en danses et cérémonies traditionnelles.",
      traditions: [
        "Cérémonie du Mukudj (passage)",
        "Danses traditionnelles Okuyi",
        "Présentation des regalia familiaux"
      ],
      color: "#DC143C",
      colorName: "Rouge Pourpre"
    }
  };

  // Informations sur les pagnes
  const pagneInfo = {
    bride: {
      mainColor: "#DC143C",
      secondaryColor: "#FFD700",
      colorName: "Rouge et Or",
      pattern: "Motifs Punu traditionnels",
      symbolism: "Le rouge symbolise la passion et la vie, l'or représente la richesse et la prospérité",
      description: "Pagne tissé à la main avec des motifs géométriques ancestraux Punu. Les femmes de la famille portent des pagnes assortis.",
      accessories: [
        "Foulard assorti (Mushangi)",
        "Collier de perles traditionnelles",
        "Bracelets en cuivre doré"
      ]
    },
    groom: {
      mainColor: "#8B4513",
      secondaryColor: "#000000",
      colorName: "Brun et Noir",
      pattern: "Motifs Fang géométriques",
      symbolism: "Le brun représente la terre ancestrale, le noir symbolise la force et la sagesse",
      description: "Tissu traditionnel Fang avec motifs de losanges et lignes symbolisant l'unité familiale.",
      accessories: [
        "Chapeau traditionnel",
        "Bâton de chef (symbole d'autorité)",
        "Ceinture tissée"
      ]
    },
    family: {
      description: "Les familles des deux côtés portent des pagnes coordonnés selon les couleurs de leur clan, créant une harmonie visuelle magnifique durant la cérémonie."
    }
  };

  // Informations pratiques
  const ceremonyDetails = {
    location: {
      name: "Village Traditionnel d'Oyem",
      address: "Oyem, Province du Woleu-Ntem, Gabon",
      description: "Un lieu sacré où se déroulent les cérémonies traditionnelles Fang depuis des générations",
      mapCoordinates: "1.5993° N, 11.5793° E"
    },
    schedule: {
      date: "Samedi 14 Juin 2025",
      time: "10h00 - 18h00",
      phases: [
        { time: "10h00", event: "Accueil des familles et invités", icon: "🎭" },
        { time: "11h00", event: "Présentation des dots et palabres", icon: "💰" },
        { time: "13h00", event: "Repas traditionnel", icon: "🍽️" },
        { time: "15h00", event: "Danses et chants traditionnels", icon: "💃" },
        { time: "16h30", event: "Bénédictions des anciens", icon: "🙏" },
        { time: "17h30", event: "Union officielle coutumière", icon: "💍" }
      ]
    },
    dressCode: {
      required: "Tenue traditionnelle gabonaise obligatoire",
      suggestions: [
        "Pagnes aux couleurs des clans (rouge/or ou brun/noir)",
        "Tenues en tissu wax coloré acceptées",
        "Éviter le blanc (réservé aux mariés)"
      ]
    }
  };

  const tabs = [
    { id: 'traditions', label: 'Nos Traditions', icon: '🎭' },
    { id: 'pagnes', label: 'Les Pagnes', icon: '👘' },
    { id: 'programme', label: 'Programme', icon: '📅' },
    { id: 'lieu', label: 'Lieu & Infos', icon: '📍' }
  ];

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#0a0a0a] via-gray-900 to-[#0a0a0a] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-0 w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(139,69,19,0.15) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-0 w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(220,20,60,0.15) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-600" />
            <span className="text-amber-500 text-sm tracking-[0.3em] uppercase">Première Cérémonie</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-red-600" />
          </motion.div>

          <h2 
            className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-red-400 mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Mariage Coutumier
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            L'union de deux ethnies, deux clans, deux familles. Une célébration des traditions ancestrales du Gabon dans toute leur splendeur.
          </p>
        </motion.div>

        {/* Ethnies Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-20"
        >
          {/* Côté Marié (Fang) */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-br from-amber-600 to-orange-600 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
            <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <pattern id="fang-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M0,10 L10,0 L20,10 L10,20 Z" fill="currentColor" />
                  </pattern>
                  <rect width="100" height="100" fill="url(#fang-pattern)" />
                </svg>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${ethnicInfo.groom.color}, #654321)` }}
                >
                  👰🏾
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Le Marié</p>
                  <h3 className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {ethnicInfo.groom.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-amber-400 font-semibold text-lg mb-1">Ethnie : {ethnicInfo.groom.ethnie}</p>
                  <p className="text-gray-500 text-sm mb-2">{ethnicInfo.groom.clan}</p>
                  <p className="text-gray-400 leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {ethnicInfo.groom.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-800">
                  <p className="text-white font-medium mb-3">Traditions principales :</p>
                  <ul className="space-y-2">
                    {ethnicInfo.groom.traditions.map((tradition, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span className="text-amber-500 mt-1">▸</span>
                        <span>{tradition}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: ethnicInfo.groom.color }}
                  />
                  <span className="text-gray-400 text-sm">Couleur du clan : {ethnicInfo.groom.colorName}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Côté Mariée (Punu) */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-br from-red-600 to-rose-600 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
            <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <pattern id="punu-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
                  </pattern>
                  <rect width="100" height="100" fill="url(#punu-pattern)" />
                </svg>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${ethnicInfo.bride.color}, #8B0000)` }}
                >
                  👰🏾
                </div>
                <div>
                  <p className="text-gray-500 text-sm">La Mariée</p>
                  <h3 className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {ethnicInfo.bride.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-rose-400 font-semibold text-lg mb-1">Ethnie : {ethnicInfo.bride.ethnie}</p>
                  <p className="text-gray-500 text-sm mb-2">{ethnicInfo.bride.clan}</p>
                  <p className="text-gray-400 leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {ethnicInfo.bride.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-800">
                  <p className="text-white font-medium mb-3">Traditions principales :</p>
                  <ul className="space-y-2">
                    {ethnicInfo.bride.traditions.map((tradition, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span className="text-rose-500 mt-1">▸</span>
                        <span>{tradition}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: ethnicInfo.bride.color }}
                  />
                  <span className="text-gray-400 text-sm">Couleur du clan : {ethnicInfo.bride.colorName}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-600 to-red-600 text-white shadow-lg'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 border border-gray-700'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Traditions Tab */}
          {activeTab === 'traditions' && (
            <motion.div
              key="traditions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Déroulement des Traditions
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-amber-400 mb-4 flex items-center gap-2">
                    <span>🎭</span> Traditions Fang
                  </h4>
                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="font-medium text-white mb-2">La Dot (Nsua)</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Échange symbolique entre les deux familles comprenant des biens matériels et immatériels, scellant l'alliance.
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="font-medium text-white mb-2">Palabre des Anciens</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Les chefs de famille partagent les valeurs ancestrales et bénissent l'union.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-rose-400 mb-4 flex items-center gap-2">
                    <span>🎭</span> Traditions Punu
                  </h4>
                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="font-medium text-white mb-2">Mukudj (Passage)</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Cérémonie marquant le passage de la mariée de sa famille d'origine à sa nouvelle famille.
                      </p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="font-medium text-white mb-2">Danses Okuyi</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Danses traditionnelles exécutées avec les célèbres masques blancs Punu.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Pagnes Tab */}
          {activeTab === 'pagnes' && (
            <motion.div
              key="pagnes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Les Pagnes Traditionnels
              </h3>

              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* Pagne Mariée */}
                <div className="bg-gradient-to-br from-red-900/20 to-rose-900/20 border border-red-800/30 rounded-2xl p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div 
                        className="w-20 h-20 rounded-lg shadow-xl"
                        style={{
                          background: `linear-gradient(135deg, ${pagneInfo.bride.mainColor}, ${pagneInfo.bride.secondaryColor})`
                        }}
                      />
                      <div className="absolute inset-0 rounded-lg" style={{
                        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                      }} />
                    </div>
                    <div>
                      <p className="text-rose-400 font-semibold text-lg">Côté Mariée</p>
                      <p className="text-gray-300 font-medium">{pagneInfo.bride.colorName}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-white font-medium mb-2">Motifs & Patterns</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.bride.pattern}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-2">Symbolisme</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.bride.symbolism}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-2">Description</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.bride.description}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-3">Accessoires</p>
                      <ul className="space-y-2">
                        {pagneInfo.bride.accessories.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-400 text-sm">
                            <span className="text-rose-500">✦</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Pagne Marié */}
                <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 border border-amber-800/30 rounded-2xl p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div 
                        className="w-20 h-20 rounded-lg shadow-xl"
                        style={{
                          background: `linear-gradient(135deg, ${pagneInfo.groom.mainColor}, ${pagneInfo.groom.secondaryColor})`
                        }}
                      />
                      <div className="absolute inset-0 rounded-lg" style={{
                        backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                      }} />
                    </div>
                    <div>
                      <p className="text-amber-400 font-semibold text-lg">Côté Marié</p>
                      <p className="text-gray-300 font-medium">{pagneInfo.groom.colorName}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-white font-medium mb-2">Motifs & Patterns</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.groom.pattern}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-2">Symbolisme</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.groom.symbolism}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-2">Description</p>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {pagneInfo.groom.description}
                      </p>
                    </div>

                    <div>
                      <p className="text-white font-medium mb-3">Accessoires</p>
                      <ul className="space-y-2">
                        {pagneInfo.groom.accessories.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-400 text-sm">
                            <span className="text-amber-500">✦</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Note pour les familles */}
              <div className="bg-gradient-to-r from-amber-900/20 via-rose-900/20 to-orange-900/20 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">👨‍👩‍👧‍👦</span>
                  <div>
                    <p className="text-white font-semibold mb-2">Note pour les Familles</p>
                    <p className="text-gray-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {pagneInfo.family.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Programme Tab */}
          {activeTab === 'programme' && (
            <motion.div
              key="programme"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12"
            >
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Programme de la Journée
                </h3>
                <p className="text-2xl text-amber-400 font-semibold mb-2">{ceremonyDetails.schedule.date}</p>
                <p className="text-gray-400">{ceremonyDetails.schedule.time}</p>
              </div>

              <div className="max-w-3xl mx-auto space-y-6">
                {ceremonyDetails.schedule.phases.map((phase, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative group"
                  >
                    <div className="flex items-start gap-6 bg-gray-800/30 hover:bg-gray-800/50 border border-gray-700 hover:border-amber-600/50 rounded-2xl p-6 transition-all duration-300">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-red-600 flex items-center justify-center text-2xl shadow-lg">
                          {phase.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-amber-400 font-bold text-lg">{phase.time}</span>
                          <div className="h-px flex-1 bg-gradient-to-r from-amber-600/50 to-transparent" />
                        </div>
                        <p className="text-white font-semibold text-lg mb-1">{phase.event}</p>
                      </div>
                    </div>

                    {/* Connecting Line */}
                    {idx < ceremonyDetails.schedule.phases.length - 1 && (
                      <div className="absolute left-8 top-[88px] w-[2px] h-6 bg-gradient-to-b from-amber-600/50 to-transparent" />
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Lieu & Infos Tab */}
          {activeTab === 'lieu' && (
            <motion.div
              key="lieu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-bold text-white mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                Lieu & Informations Pratiques
              </h3>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Lieu */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 border border-amber-800/30 rounded-2xl p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-600 to-red-600 flex items-center justify-center text-xl">
                        📍
                      </div>
                      <div>
                        <p className="text-amber-400 font-semibold text-lg mb-1">{ceremonyDetails.location.name}</p>
                        <p className="text-gray-400 text-sm">{ceremonyDetails.location.address}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {ceremonyDetails.location.description}
                    </p>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <span>🗺️</span>
                      <span>{ceremonyDetails.location.mapCoordinates}</span>
                    </div>
                  </div>

                  {/* Carte (placeholder) */}
                  <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-4 h-64 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <svg className="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-sm">Carte interactive à venir</p>
                    </div>
                  </div>
                </div>

                {/* Code Vestimentaire */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-rose-900/20 to-red-900/20 border border-rose-800/30 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl">👘</span>
                      <h4 className="text-xl font-semibold text-white">Code Vestimentaire</h4>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-rose-900/20 border border-rose-700/30 rounded-xl p-4">
                        <p className="text-rose-400 font-semibold mb-2">✓ Obligatoire</p>
                        <p className="text-gray-300 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {ceremonyDetails.dressCode.required}
                        </p>
                      </div>

                      <div>
                        <p className="text-white font-medium mb-3">Suggestions :</p>
                        <ul className="space-y-2">
                          {ceremonyDetails.dressCode.suggestions.map((suggestion, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                              <span className="text-rose-500 mt-1">✦</span>
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Informations supplémentaires */}
                  <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6">
                    <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <span>ℹ️</span> À Savoir
                    </h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span>
                        <span>Parking disponible sur place</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span>
                        <span>Cérémonie en extérieur (prévoir chapeau/parasol)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span>
                        <span>Repas traditionnel inclus</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-500">•</span>
                        <span>Photos et vidéos autorisées</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CustomaryWedding;