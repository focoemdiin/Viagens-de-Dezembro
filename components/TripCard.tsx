import React from 'react';
import { Trip, RouteType } from '../types';
import { MessageCircle, Calendar, ArrowRight, Gift, PartyPopper } from 'lucide-react';

interface TripCardProps {
  trip: Trip;
  contactNumber: string;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, contactNumber }) => {
  // Helper to get full city names
  const getRouteLabel = (route: RouteType) => {
    if (route === RouteType.PA_TO_BH) {
      return (
        <div className="flex items-center justify-center gap-2">
          <span>Pedra Azul</span>
          <ArrowRight size={14} className="opacity-50" />
          <span>Belo Horizonte</span>
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center gap-2">
        <span>Belo Horizonte</span>
        <ArrowRight size={14} className="opacity-50" />
        <span>Pedra Azul</span>
      </div>
    );
  };

  // Helper for styles based on type
  const getStyles = () => {
    switch (trip.type) {
      case 'NATAL':
        return {
          border: 'border-red-500',
          bg: 'bg-red-50',
          text: 'text-red-700',
          badge: 'bg-red-100 text-red-800 border-red-200',
          btn: 'bg-red-600 hover:bg-red-700',
          icon: <Gift size={14} />,
          label: 'Especial de Natal'
        };
      case 'ANO_NOVO':
        return {
          border: 'border-purple-500',
          bg: 'bg-purple-50',
          text: 'text-purple-700',
          badge: 'bg-purple-100 text-purple-800 border-purple-200',
          btn: 'bg-purple-600 hover:bg-purple-700',
          icon: <PartyPopper size={14} />,
          label: 'Especial Ano Novo'
        };
      default:
        return {
          border: 'border-emerald-500',
          bg: 'bg-white',
          text: 'text-emerald-700',
          badge: null,
          btn: 'bg-emerald-600 hover:bg-emerald-700',
          icon: null,
          label: null
        };
    }
  };

  const styles = getStyles();

  const handleBooking = () => {
    const message = `Olá! Gostaria de reservar uma vaga na viagem *${trip.route}* para o dia *${trip.date}*. Ainda tem vagas?`;
    const url = `https://wa.me/${contactNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className={`relative group rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border-l-4 overflow-hidden bg-white ${styles.border}`}>
      
      {/* Holiday Badge */}
      {styles.label && (
        <div className={`absolute top-0 right-0 text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1 ${styles.badge}`}>
          {styles.icon}
          {styles.label}
        </div>
      )}

      <div className="p-5 flex flex-col items-center text-center">
        
        {/* Date */}
        <div className="mb-3">
           <div className="inline-flex flex-col items-center justify-center border border-slate-100 bg-slate-50 rounded-lg p-2 w-16 h-16 shadow-sm">
              <Calendar size={16} className="text-slate-400 mb-1" />
              <span className={`text-lg font-bold ${styles.text}`}>{trip.date}</span>
           </div>
        </div>

        {/* Route */}
        <h3 className="text-lg font-bold text-slate-800 mb-4 w-full border-b border-slate-100 pb-4">
          {getRouteLabel(trip.route)}
        </h3>

        {/* Smaller Button */}
        <button
          onClick={handleBooking}
          className={`text-sm font-medium text-white px-6 py-2 rounded-full flex items-center gap-2 transition-transform active:scale-95 ${styles.btn}`}
        >
          <MessageCircle size={16} />
          Reservar
        </button>
      </div>
    </div>
  );
};