import { ExerciseProgress } from '../../src/workouts/ExerciseProgress';
import { DetailScreen } from '../../src/ui/DetailScreen';
import { useLocalSearchParams } from 'expo-router';
import { usePlanning } from '../../src/planning/PlanningProvider';
import { AppText, Feedback, Section } from '../../src/ui/components';
import { color } from '../../src/ui/theme';

export default function ExerciseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, exercises, retry } = usePlanning();
  const exercise = exercises.find((item) => item.id === id);

  return (
    <DetailScreen title="Egzersiz detayı" fallback="/egzersizler">
      {state.kind === 'loading' && <Feedback kind="loading" title="Egzersiz yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Egzersiz yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && (exercise ? (
        <><Section title={exercise.name}>
          <AppText tint={color.muted}>{exercise.group} · {exercise.equipment}</AppText>
          {exercise.notes && <AppText>{exercise.notes}</AppText>}
        </Section>
        <ExerciseProgress key={exercise.id} exerciseId={exercise.id} records={state.data.records ?? []} /></>
      ) : <Feedback kind="error" title="Egzersiz bulunamadı" />)}
    </DetailScreen>
  );
}
