export enum RouteType {
  PA_TO_BH = 'PA/BH',
  BH_TO_PA = 'BH/PA'
}

export type HolidayType = 'NORMAL' | 'NATAL' | 'ANO_NOVO';

export interface Trip {
  id: string;
  date: string; // Format: DD/MM
  route: RouteType;
  type: HolidayType;
  dayOfWeek?: string;
}

export interface ScheduleData {
  trips: Trip[];
  phones: string[];
}