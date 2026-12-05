type Target = { kg: number; reps: number };
type RoutineExercise = { name: string; targets: Target[] };
type CompletedExercise = { name: string; sets: { kg: number; reps: number }[] };

export type Routine = {
  id: string;
  title: string;
  day?: string;
  exercises: RoutineExercise[];
};

export type WorkoutRecord = {
  id: string;
  title: string;
  date: string;
  durationMinutes: number;
  exercises: CompletedExercise[];
};

export const routines: Routine[] = [
  {
    id: 'itis',
    title: 'İtiş Günü A',
    day: 'Cumartesi',
    exercises: [
      { name: 'Barla göğüs presi', targets: [{ kg: 55, reps: 10 }, { kg: 60, reps: 8 }, { kg: 60, reps: 8 }] },
      { name: 'Eğimli dambıl presi', targets: [{ kg: 18, reps: 10 }, { kg: 20, reps: 8 }] },
      { name: 'Dambılla yana açış', targets: [{ kg: 8, reps: 12 }, { kg: 8, reps: 12 }] },
    ],
  },
  {
    id: 'cekis',
    title: 'Çekiş Günü B',
    exercises: [
      { name: 'Barla öne eğilerek çekiş', targets: [{ kg: 40, reps: 10 }, { kg: 45, reps: 8 }] },
      { name: 'Geniş tutuş üstten çekiş', targets: [{ kg: 35, reps: 12 }, { kg: 40, reps: 10 }] },
    ],
  },
];

export const workoutHistory: WorkoutRecord[] = [
  {
    id: '2026-12-02-itis',
    title: 'İtiş Günü A',
    date: '2026-12-02',
    durationMinutes: 42,
    exercises: [
      { name: 'Barla göğüs presi', sets: [{ kg: 55, reps: 10 }, { kg: 57.5, reps: 8 }, { kg: 57.5, reps: 7 }] },
      { name: 'Eğimli dambıl presi', sets: [{ kg: 18, reps: 10 }, { kg: 18, reps: 9 }] },
      { name: 'Dambılla yana açış', sets: [{ kg: 8, reps: 12 }, { kg: 8, reps: 10 }] },
    ],
  },
  {
    id: '2026-11-30-cekis',
    title: 'Çekiş Günü B',
    date: '2026-11-30',
    durationMinutes: 34,
    exercises: [
      { name: 'Barla öne eğilerek çekiş', sets: [{ kg: 40, reps: 10 }, { kg: 42.5, reps: 8 }] },
      { name: 'Geniş tutuş üstten çekiş', sets: [{ kg: 35, reps: 12 }, { kg: 37.5, reps: 10 }] },
    ],
  },
];
