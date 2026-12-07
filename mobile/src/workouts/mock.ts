type CompletedExercise = { name: string; sets: { kg: number; reps: number }[] };

export type WorkoutRecord = {
  id: string;
  title: string;
  date: string;
  durationMinutes: number;
  exercises: CompletedExercise[];
};

export const workoutHistory: WorkoutRecord[] = [
  {
    id: '2026-12-02-itis',
    title: 'İtiş Günü A',
    date: '2026-12-02',
    durationMinutes: 42,
    exercises: [
      { name: 'Barbell Bench Press', sets: [{ kg: 55, reps: 10 }, { kg: 57.5, reps: 8 }, { kg: 57.5, reps: 7 }] },
      { name: 'Incline Dumbbell Press', sets: [{ kg: 18, reps: 10 }, { kg: 18, reps: 9 }] },
      { name: 'Dumbbell Lateral Raise', sets: [{ kg: 8, reps: 12 }, { kg: 8, reps: 10 }] },
    ],
  },
  {
    id: '2026-11-30-cekis',
    title: 'Çekiş Günü B',
    date: '2026-11-30',
    durationMinutes: 34,
    exercises: [
      { name: 'Barbell Row', sets: [{ kg: 40, reps: 10 }, { kg: 42.5, reps: 8 }] },
      { name: 'Lat Pulldown', sets: [{ kg: 35, reps: 12 }, { kg: 37.5, reps: 10 }] },
    ],
  },
];
