import type { WorkoutRecord } from '../workouts/record';
export const weekdays = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'] as const;
export type Weekday = (typeof weekdays)[number];

export const muscleGroups = ['Göğüs', 'Sırt', 'Bacak', 'Omuz', 'Kol', 'Karın'] as const;
export const equipmentOptions = ['Bar', 'Dambıl', 'Makine', 'Kablo', 'Vücut ağırlığı', 'Diğer'] as const;

export type Exercise = {
  id: string;
  name: string;
  group: (typeof muscleGroups)[number];
  equipment: (typeof equipmentOptions)[number];
  notes?: string;
  aliases?: readonly string[];
};

export type SetTarget = { kg: number; reps: number };

export type Routine = {
  id: string;
  title: string;
  day?: Weekday;
  exercises: { exerciseId: string; targets: SetTarget[] }[];
};

export type PlanningData = { routines: Routine[]; customExercises: Exercise[]; records?: WorkoutRecord[] };

export function localId(prefix: 'routine' | 'custom' | 'workout') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function searchText(value: string) {
  return value.trim().toLocaleLowerCase('tr-TR');
}

export function exerciseSearchKey(value: string) {
  return searchText(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[\s-]+/g, '');
}

export function parseTarget(kgText: string, repsText: string): SetTarget | undefined {
  const weight = kgText.trim();
  const repetitions = repsText.trim();
  if (!/^\d+(?:[.,]\d+)?$/.test(weight) || !/^\d+$/.test(repetitions)) return;

  const kg = Number(weight.replace(',', '.'));
  const reps = Number(repetitions);
  if (Number.isFinite(kg) && Number.isSafeInteger(reps) && reps > 0) return { kg, reps };
}

export function routinesForDay(routines: Routine[], date: Date) {
  return routines.filter(({ day }) => day === weekdays[date.getDay()]);
}
