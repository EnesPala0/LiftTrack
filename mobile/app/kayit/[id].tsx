import { useLocalSearchParams } from 'expo-router';
import { AppText, Feedback, Screen } from '../../src/ui/components';
import { color } from '../../src/ui/theme';
import { ExerciseSets, formatWorkoutDate } from '../../src/workouts/cards';
import { workoutHistory } from '../../src/workouts/mock';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const record = workoutHistory.find((item) => item.id === id);

  return (
    <Screen>
      {record ? (
        <>
          <AppText accessibilityRole="header" variant="heading">{record.title}</AppText>
          <AppText tint={color.muted}>{formatWorkoutDate(record.date)}</AppText>
          <AppText variant="mono" tint={color.muted}>{record.durationMinutes} dk</AppText>
          {record.exercises.map(({ name, sets }) => <ExerciseSets key={name} name={name} sets={sets} />)}
        </>
      ) : (
        <Feedback kind="error" title="Antrenman kaydı bulunamadı" />
      )}
    </Screen>
  );
}
