import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { routinesForDay } from '../planning/model';
import { usePlanning } from '../planning/PlanningProvider';

const scenario = __DEV__ ? process.env.EXPO_PUBLIC_LIFTTRACK_HOME_SCENARIO : undefined;

export function useHomeData() {
  const { state: planning, retry: retryPlanning } = usePlanning();
  const [date, setDate] = useState(() => new Date());
  const [preview, setPreview] = useState(
    scenario === 'yukleme' ? 'loading' : scenario === 'hata' ? 'error' : 'ready',
  );

  useEffect(() => {
    if (scenario !== 'yukleme') return;
    const timer = setTimeout(() => setPreview('ready'), 3000);
    return () => clearTimeout(timer);
  }, []);

  useFocusEffect(useCallback(() => {
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      const next = new Date(now);
      next.setHours(24, 0, 0, 0);
      setDate(now);
      timer = setTimeout(refresh, next.getTime() - now.getTime());
    }
    refresh();
    const listener = AppState.addEventListener('change', (status) => {
      if (status === 'active') refresh();
    });
    return () => { clearTimeout(timer); listener.remove(); };
  }, []));

  function retry() {
    setPreview('ready');
    if (planning.kind === 'error') retryPlanning();
  }

  return {
    kind: preview === 'ready' ? planning.kind : preview,
    planned: planning.kind === 'ready' && scenario !== 'bos' ? routinesForDay(planning.data.routines, date) : [],
    recent: planning.kind === 'ready' && scenario !== 'bos' ? (planning.data.records ?? []).slice(0, 3) : [],
    retry,
  };
}
