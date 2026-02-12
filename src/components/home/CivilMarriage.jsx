import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Scale } from 'lucide-react'; // Si tu utilises lucide-react

const CivilMarriage = () => {
  return (
    <section id="civil" className="relative py-24 bg-white overflow-hidden">
      {/* Éléments de décoration en arrière-plan */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Colonne Gauche : Design & Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mariage Civil" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply" />
            </div>
            
            {/* Carte flottante "Officiel" */}
            <div className="absolute -bottom-10 -right-10 bg-[#1e293b] text-white p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
              <Scale className="text-amber-400 mb-4" size={32} />
              <h4 className="text-xl font-serif mb-2">L'Union Légale</h4>
              <p className="text-slate-300 text-sm font-light leading-relaxed">
                Un engagement sacré devant la loi, entourés de nos témoins et de nos familles.
              </p>
            </div>
          </motion.div>

          {/* Colonne Droite : Détails */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-amber-600 font-bold uppercase tracking-[0.3em] text-xs"
              >
                Cérémonie Officielle
              </motion.span>
              <h2 className="text-5xl md:text-6xl font-serif text-slate-900 mt-4 mb-6">
                Le Mariage Civil
              </h2>
              <p className="text-slate-500 font-light text-lg">
                C'est à l'Hôtel de Ville que nous échangerons nos vœux officiels et signerons le registre qui fera de nous, légalement, Monsieur et Madame.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Carte Lieu */}
              <div className="flex items-start gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <MapPin className="text-amber-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Lieu de la cérémonie</h4>
                  <p className="text-slate-500 text-sm">Mairie du 1er Arrondissement, Libreville</p>
                  <a href="#" className="text-amber-600 text-xs font-bold mt-2 inline-block hover:underline">VOIR SUR LA CARTE</a>
                </div>
              </div>

              {/* Carte Heure */}
              <div className="flex items-start gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <Clock className="text-amber-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Heure du rendez-vous</h4>
                  <p className="text-slate-500 text-sm">10:00 — Merci d'arriver 15 minutes à l'avance pour l'installation.</p>
                </div>
              </div>

              {/* Carte Date */}
              <div className="flex items-start gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  <Calendar className="text-amber-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Date Prévue</h4>
                  <p className="text-slate-500 text-sm">Samedi 21 Juin 2025</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-amber-600 transition-colors shadow-lg shadow-slate-200">
                Ajouter au calendrier
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CivilMarriage;