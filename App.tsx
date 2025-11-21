import React, { useState } from 'react';
import { Header } from './components/Header';
import { TripCard } from './components/TripCard';
import { INITIAL_TRIPS, CONTACT_NUMBERS } from './constants';
import { Trip, RouteType } from './types';
import { Search, Filter, Star, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [trips] = useState<Trip[]>(INITIAL_TRIPS);
  const [filter, setFilter] = useState<'ALL' | 'HOLIDAY' | RouteType>('ALL');

  const filteredTrips = trips.filter(trip => {
    if (filter === 'ALL') return true;
    if (filter === 'HOLIDAY') return trip.type !== 'NORMAL';
    return trip.route === filter;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />

      <main className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
        
        {/* Controls Section */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto w-full justify-center pb-2 md:pb-0 no-scrollbar">
              <button 
                onClick={() => setFilter('ALL')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'ALL' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Todas
              </button>
              <button 
                onClick={() => setFilter(RouteType.PA_TO_BH)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === RouteType.PA_TO_BH ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Pedra Azul
              </button>
              <button 
                onClick={() => setFilter(RouteType.BH_TO_PA)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === RouteType.BH_TO_PA ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                BH
              </button>
              <button 
                onClick={() => setFilter('HOLIDAY')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${filter === 'HOLIDAY' ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                <Sparkles size={14} />
                Festas
              </button>
            </div>

          </div>
        </div>

        {/* List Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTrips.length > 0 ? (
            filteredTrips.map((trip) => (
              <TripCard 
                key={trip.id} 
                trip={trip} 
                contactNumber={CONTACT_NUMBERS[0]}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-slate-400">
              <Search size={48} className="mx-auto mb-4 opacity-20" />
              <p>Nenhuma viagem encontrada para este filtro.</p>
            </div>
          )}
        </div>
        
        <p className="text-center text-slate-400 text-xs mt-8 mb-4">
          Transivan Turismo • Conforto e Segurança
        </p>

      </main>
    </div>
  );
};

export default App;