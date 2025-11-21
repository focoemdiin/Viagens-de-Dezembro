import { RouteType, Trip } from './types';

// Data organized: 3 Normal, 2 Christmas, 3 New Year
export const INITIAL_TRIPS: Trip[] = [
  // 3 PASSAGENS VERDES (NORMAL)
  { id: '1', date: '03/12', route: RouteType.PA_TO_BH, type: 'NORMAL' },
  { id: '2', date: '06/12', route: RouteType.BH_TO_PA, type: 'NORMAL' },
  { id: '3', date: '10/12', route: RouteType.PA_TO_BH, type: 'NORMAL' },

  // 2 PASSAGENS VERMELHAS (NATAL)
  { id: '4', date: '22/12', route: RouteType.BH_TO_PA, type: 'NATAL' },
  { id: '5', date: '23/12', route: RouteType.PA_TO_BH, type: 'NATAL' },

  // 3 PASSAGENS ROXAS (ANO NOVO)
  { id: '6', date: '27/12', route: RouteType.PA_TO_BH, type: 'ANO_NOVO' },
  { id: '7', date: '30/12', route: RouteType.BH_TO_PA, type: 'ANO_NOVO' },
  { id: '8', date: '02/01', route: RouteType.PA_TO_BH, type: 'ANO_NOVO' },
];

export const CONTACT_NUMBERS = ['5531999293366', '5531990651443']; 
export const COMPANY_NAME = "Transivan Turismo";