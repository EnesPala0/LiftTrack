import { DetailScreen } from '../../src/ui/DetailScreen';
import { useLocalSearchParams } from 'expo-router';
import { AppText, Feedback } from '../../src/ui/components';
import { color } from '../../src/ui/theme';
import { ExerciseSets, formatWorkoutDate } from '../../src/workouts/cards';
import { usePlanning } from '../../src/planning/PlanningProvider';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, retry } = usePlanning();
  const record = state.kind === "ready" && state.data.records?.find(item => item.id === id);

  return (
    <DetailScreen title="Antrenman detayı" fallback="/gecmis">
      {state.kind === "loading" ? <Feedback kind="loading" title="Kayıt yükleniyor…" /> : state.kind === "error" ? <Feedback kind="error" title="Kayıt yüklenemedi" onRetry={retry} /> : record ? (
        <>
          <AppText accessibilityRole="header" variant="heading">{record.title}</AppText>
          <AppText tint={color.muted}>{formatWorkoutDate(record.date)}</AppText>
          <AppText variant="mono" tint={color.muted}>{record.durationMinutes} dk</AppText>
          {record.note && <AppText>{record.note}</AppText>}
          {record.exercises.map(({ name, sets }) => <ExerciseSets key={name} name={name} sets={sets} />)}
        </>
      ) : (
        <Feedback kind="error" title="Antrenman kaydı bulunamadı" />
      )}
    </DetailScreen>
  );
}
