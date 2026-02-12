import React from 'react';
import { Heart } from 'lucide-react';

export default function Header() {
  return (
    // 1. Ajustement du padding (p-8 sur mobile, p-12 sur desktop)
    <div className="bg-gradient-to-r from-rose-400 to-pink-400 p-8 md:p-12 text-center relative overflow-hidden">
      
      {/* 2. Éléments décoratifs (Émojis) : taille adaptée aux écrans */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 left-4 text-4xl md:text-6xl opacity-75">💐</div>
        <div className="absolute bottom-4 right-4 text-4xl md:text-6xl opacity-75">💐</div>
        {/* On peut ajouter des cœurs pour un effet de fond subtil */}
        <div className="absolute top-1/4 right-1/4 text-2xl md:text-4xl text-white opacity-50">❤️</div>
        <div className="absolute bottom-1/4 left-1/4 text-2xl md:text-4xl text-white opacity-50">❤️</div>
      </div>
      
      {/* 3. Icône Cœur : taille ajustée */}
      <Heart className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-4 text-white animate-pulse relative z-10" /> 
      
      {/* 4. Noms des mariés : taille agrandie sur desktop */}
      <h1 className="text-4xl md:text-6xl font-serif text-white mb-2 relative z-10 tracking-wider">
        Sophie & Alexandre
      </h1>
      
      {/* 5. Sous-titre : taille agrandie sur desktop */}
      <p className="text-lg md:text-xl font-light text-white relative z-10">
        ont la joie de vous inviter à leur mariage
      </p>
      
    </div>
  );
}