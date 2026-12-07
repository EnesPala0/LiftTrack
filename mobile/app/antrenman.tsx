import { DetailScreen } from '../src/ui/DetailScreen';
import { useLocalSearchParams } from 'expo-router';
import { usePlanning } from '../src/planning/PlanningProvider';
import { AppText, Feedback } from '../src/ui/components';
import { color } from '../src/ui/theme';
import { ExerciseSets } from '../src/workouts/cards';

export default function WorkoutScreen() {
  const { rutin } = useLocalSearchParams<{ rutin?: string }>();
  const { state, exercises, retry } = usePlanning();
  const routine = state.kind === 'ready' ? state.data.routines.find((item) => item.id === rutin) : undefined;

  if (rutin && state.kind === 'loading') {
    return <DetailScreen title="Aktif antrenman" fallback="/"><Feedback kind="loading" title="Rutin yükleniyor…" /></DetailScreen>;
  }
  if (rutin && state.kind === 'error') {
    return <DetailScreen title="Aktif antrenman" fallback="/"><Feedback kind="error" title="Rutin yüklenemedi" onRetry={retry} /></DetailScreen>;
  }

  return (
    <DetailScreen title="Aktif antrenman" fallback="/">
      {routine ? (
        <>
          <AppText accessibilityRole="header" variant="heading">{routine.title}</AppText>
          <AppText tint={color.muted}>Antrenman başladı. Rutin hedefleri aşağıda.</AppText>
          {routine.exercises.map(({ exerciseId, targets }) => (
            <ExerciseSets
              key={exerciseId}
              name={exercises.find(({ id }) => id === exerciseId)?.name ?? 'Egzersiz'}
              sets={targets}
            />
          ))}
        </>
      ) : rutin ? (
        <Feedback kind="error" title="Rutin bulunamadı" />
      ) : (
        <Feedback kind="empty" title="Boş antrenman başladı" message="Set kaydı bu prototipte henüz hazır değil." />
      )}
    </DetailScreen>
  );
}
