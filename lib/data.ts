export const SPORT_DAYS = [2, 3, 5, 6]; // Tue, Wed, Fri, Sat (JS getDay())

export const ROUTINE_STEPS = [
  { id: "nophone",    icon: "📵", name: "Se lever sans prendre le téléphone", desc: "Protéger l'éveil avant le bruit du monde" },
  { id: "coldshower", icon: "🚿", name: "Douche froide",                       desc: "Boost dopamine + réveil immédiat du corps" },
  { id: "meditate",   icon: "🧘", name: "Méditation Gaia (6 min)",             desc: "Musique + respiration, ancrage de la journée" },
  { id: "treadmill",  icon: "🚶", name: "Tapis de marche + lecture (30 min)", desc: "Avec musique — premier bloc de pas + esprit" },
  { id: "hydration",  icon: "💧", name: "Grosse hydratation",                 desc: "Grand verre d'eau avant toute chose" },
  { id: "breakfast",  icon: "🍳", name: "Petit-déjeuner",                     desc: "Manger après s'être occupé de soi" },
  { id: "realshower", icon: "🚿", name: "Vraie douche (lavage)",               desc: "Clôture de la routine, prêt pour la journée" },
] as const;

export type RoutineStepId = typeof ROUTINE_STEPS[number]["id"];

export interface DayData {
  routine: Partial<Record<RoutineStepId, boolean>>;
  water: number;   // ml
  sport: boolean;
  steps: number;
  cals: number;
}

export function emptyDay(): DayData {
  return { routine: {}, water: 0, sport: false, steps: 0, cals: 0 };
}

export function routineDoneCount(data: DayData): number {
  return ROUTINE_STEPS.filter(s => data.routine[s.id]).length;
}

export function isRoutineDone(data: DayData): boolean {
  return routineDoneCount(data) === ROUTINE_STEPS.length;
}

export function isSportDay(date: Date): boolean {
  return SPORT_DAYS.includes(date.getDay());
}

export interface MissionResult {
  id: string;
  applicable: boolean;
  done: boolean;
}

export function getMissions(date: Date, data: DayData): MissionResult[] {
  const sportApp = isSportDay(date);
  return [
    { id: "routine", applicable: true,     done: isRoutineDone(data) },
    { id: "water",   applicable: true,     done: data.water >= 3000 },
    { id: "sport",   applicable: sportApp, done: sportApp && data.sport },
    { id: "steps",   applicable: true,     done: data.steps >= 15000 },
    { id: "cals",    applicable: true,     done: data.cals >= 2700 },
  ];
}

export function calcStreak(store: Record<string, DayData>): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  for (let i = 0; i <= 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const k = toKey(d);
    const data = store[k];
    if (!data) {
      if (i === 0) continue;
      break;
    }
    const missions = getMissions(d, data);
    const applicable = missions.filter(m => m.applicable);
    const done = applicable.filter(m => m.done).length;
    if (applicable.length > 0 && done / applicable.length >= 0.8) streak++;
    else if (i > 0) break;
  }
  return streak;
}

export function toKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function getWeekDays(): Date[] {
  const now = new Date();
  const dow = now.getDay();
  const diff = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export const FR_DAYS_SHORT = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
export const FR_DAYS_LONG  = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
export const FR_MONTHS     = ["jan.", "fév.", "mar.", "avr.", "mai", "juin", "juil.", "août", "sep.", "oct.", "nov.", "déc."];
