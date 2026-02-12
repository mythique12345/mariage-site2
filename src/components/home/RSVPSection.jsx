import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Users, Phone, User, AlertCircle, Send } from 'lucide-react';

const RSVPSection = () => {
  console.log("Composant RSVP chargé"); // Pour tester dans la console

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    accompagne: 'non',
    allergies: '',
    musique: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données reçues :", formData);
    alert("Merci ! Votre réservation a bien été prise en compte.");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="rsvp" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif text-slate-800 mb-4">Présence & Réservation</h2>
          <p className="text-slate-500 font-serif italic text-lg">
            Dites-nous si vous serez parmi nous pour célébrer ce grand jour.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#fcfbf7] p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                <User size={16} className="text-amber-600" /> Nom & Prénom
              </label>
              <input required type="text" name="nom" placeholder="Votre nom complet" className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                <Phone size={16} className="text-amber-600" /> Téléphone
              </label>
              <input required type="tel" name="telephone" placeholder="077 00 00 00" className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" onChange={handleChange} />
            </div>
            <div className="space-y-2 text-slate-800">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                <Users size={16} className="text-amber-600" /> Serez-vous accompagné ?
              </label>
              <select name="accompagne" className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-white outline-none" onChange={handleChange}>
                <option value="non">Je viens seul(e)</option>
                <option value="oui">Je viens avec un(e) invité(e) (+1)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                <Music size={16} className="text-amber-600" /> Une chanson pour la playlist ?
              </label>
              <input type="text" name="musique" placeholder="Titre - Artiste" className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" onChange={handleChange} />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                <AlertCircle size={16} className="text-amber-600" /> Allergies ou restrictions ?
              </label>
              <textarea name="allergies" rows="3" placeholder="Ex: Gluten, Arachides..." className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none resize-none" onChange={handleChange}></textarea>
            </div>
            <div className="md:col-span-2 mt-4">
              <button type="submit" className="w-full bg-[#1a1c20] text-white py-4 rounded-xl font-serif text-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-colors">
                Confirmer ma présence <Send size={20} />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPSection; // <--- BIEN VÉRIFIER CETTE LIGNE