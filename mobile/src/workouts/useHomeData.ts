import { useEffect, useState } from 'react';
import { routines, workoutHistory, type Routine, type WorkoutRecord } from './mock';

type HomeData = { plannedRoutine?: Routine; recent: WorkoutRecord[] };
type HomeState = { kind: 'loading' | 'error' } | { kind: 'ready'; data: HomeData };

// This setting lets Expo Go open the same screen with different local fixtures.
const scenario = __DEV__ ? process.env.EXPO_PUBLIC_LIFTTRACK_HOME_SCENARIO : undefined;

export function useHomeData() {
  const [state, setState] = useState<HomeState>({ kind: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (scenario === 'hata' && attempt === 0) {
        setState({ kind: 'error' });
        return;
      }

      const data = scenario === 'bos'
        ? { recent: [] }
        : { plannedRoutine: routines.find((routine) => routine.day), recent: workoutHistory };
      setState({ kind: 'ready', data });
    }, scenario === 'yukleme' ? 3000 : 0);

    return () => clearTimeout(timer);
  }, [attempt]);

  function retry() {
    setState({ kind: 'loading' });
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}
