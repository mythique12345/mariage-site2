import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function EventDetails() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 p-4 bg-rose-50 rounded-lg">
        <Calendar className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">Date</h3>
          <p className="text-gray-600">Samedi 15 juin 2025</p>
        </div>
      </div>

      <div className="flex items-start gap-4 p-4 bg-rose-50 rounded-lg">
        <Clock className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">Horaire</h3>
          <p className="text-gray-600">Cérémonie à 14h30</p>
          <p className="text-gray-600">Réception à partir de 16h00</p>
        </div>
      </div>

      <div className="flex items-start gap-4 p-4 bg-rose-50 rounded-lg">
        <MapPin className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">Lieu</h3>
          <p className="text-gray-600">Château de Belle Vue</p>
          <p className="text-gray-600 text-sm">123 Route des Vignobles, 75001 Paris</p>
        </div>
      </div>

      <div className="text-center py-6 border-t border-b border-rose-200 mt-8">
        <p className="text-gray-600 italic">
          "Votre présence sera notre plus beau cadeau"
        </p>
      </div>
    </div>
  );
}