import React from 'react';
import { Bus, Phone } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-emerald-900 text-white pb-16 pt-8 px-4 rounded-b-[2.5rem] shadow-lg relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="flex justify-center mb-4">
          <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
            <Bus size={32} className="text-emerald-300" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Transivan Turismo</h1>
        <p className="text-emerald-200 text-lg">Agende sua viagem com conforto e segurança</p>
        
        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <div className="inline-flex items-center gap-2 bg-emerald-800/50 px-4 py-1.5 rounded-full border border-emerald-700/50 text-sm">
             <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
             Agenda de Dezembro Aberta
          </div>
        </div>
      </div>
    </header>
  );
};