import type { WorkoutRecord } from '../workouts/record';
import { createContext, type PropsWithChildren, useContext, useEffect, useRef, useState } from 'react';
import { catalog } from './catalog';
import type { Exercise, PlanningData, Routine } from './model';
import { loadPlanning, savePlanning } from './storage';

type PlanningState =
  | { kind: 'loading' | 'error' }
  | { kind: 'ready'; data: PlanningData };

const PlanningContext = createContext<{
  state: PlanningState;
  exercises: Exercise[];
  retry: () => void;
  editRecord: (record: WorkoutRecord) => Promise<void>;
  deleteRecord: (id: string) => Promise<void>;
  saveRecord: (record: WorkoutRecord, routine?: Routine) => Promise<void>;
  saveRoutine: (routine: Routine) => Promise<void>;
  addExercise: (exercise: Exercise) => Promise<void>;
} | null>(null);

export function PlanningProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<PlanningState>({ kind: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const latest = useRef<PlanningData | null>(null);
  const writes = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    loadPlanning().then(
      (data) => {
        if (!active) return;
        latest.current = data;
        setState({ kind: 'ready', data });
      },
      () => {
        if (active) setState({ kind: 'error' });
      },
    );
    return () => { active = false; };
  }, [attempt]);

  function retry() {
    setState({ kind: 'loading' });
    setAttempt((value) => value + 1);
  }

  function update(change: (data: PlanningData) => PlanningData) {
    const pending = writes.current.then(async () => {
      if (!latest.current) throw new Error('Planning data unavailable');
      const data = change(latest.current);
      await savePlanning(data);
      latest.current = data;
      setState({ kind: 'ready', data });
    });
    // A failed write leaves the previous snapshot available for the next attempt.
    writes.current = pending.catch(() => {});
    return pending;
  }

  function saveRecord(record: WorkoutRecord, routine?: Routine) {
    return update(data => ({ ...data,
      routines: !routine ? data.routines : data.routines.some(r => r.id === routine.id)
        ? data.routines.map(r => r.id === routine.id ? routine : r) : [...data.routines, routine],
      records: [record, ...(data.records ?? []).filter(item => item.id !== record.id)] }));
  }

  function editRecord(record: WorkoutRecord) {
    return update(data => {
      if (!data.records?.some(item => item.id === record.id)) throw new Error('Record missing');
      return { ...data, records: data.records.map(item => item.id === record.id ? record : item) };
    });
  }

  function deleteRecord(id: string) {
    return update(data => ({ ...data, records: (data.records ?? []).filter(item => item.id !== id) }));
  }

  function saveRoutine(routine: Routine) {
    return update((data) => ({
      ...data,
      routines: data.routines.some(({ id }) => id === routine.id)
        ? data.routines.map((item) => item.id === routine.id ? routine : item)
        : [...data.routines, routine],
    }));
  }

  function addExercise(exercise: Exercise) {
    return update((data) => ({ ...data, customExercises: [...data.customExercises, exercise] }));
  }

  const exercises = state.kind === 'ready' ? [...catalog, ...state.data.customExercises] : catalog;
  return (
    <PlanningContext.Provider value={{ state, exercises, retry, editRecord, deleteRecord, saveRecord, saveRoutine, addExercise }}>
      {children}
    </PlanningContext.Provider>
  );
}

export function usePlanning() {
  const planning = useContext(PlanningContext);
  if (!planning) throw new Error('PlanningProvider is required');
  return planning;
}
