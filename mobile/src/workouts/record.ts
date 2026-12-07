type CompletedExercise = { exerciseId: string; name: string; sets: { kg: number; reps: number; slot?: number; target?: { kg: number; reps: number } }[] };

export type WorkoutRecord = {
  id: string;
  routineId?: string;
  title: string;
  date: string;
  note?: string;
  durationMinutes: number;
  exercises: CompletedExercise[];
};


export function validRecord(record: WorkoutRecord) {
  return record && typeof record.id === 'string' && typeof record.title === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(record.date) && Number.isFinite(record.durationMinutes)
    && (record.note === undefined || typeof record.note === 'string')
    && Array.isArray(record.exercises) && record.exercises.length > 0
    && record.exercises.every(e => e && typeof e.exerciseId === 'string' && typeof e.name === 'string'
      && Array.isArray(e.sets) && e.sets.length > 0 && e.sets.every(s => s && Number.isFinite(s.kg)
        && s.kg >= 0 && Number.isSafeInteger(s.reps) && s.reps > 0));
}
