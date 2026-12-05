import { useLocalSearchParams } from 'expo-router';
import { AppText, Feedback, Screen } from '../src/ui/components';
import { color } from '../src/ui/theme';
import { ExerciseSets } from '../src/workouts/cards';
import { routines } from '../src/workouts/mock';

export default function WorkoutScreen() {
  const { rutin } = useLocalSearchParams<{ rutin?: string }>();
  const routine = routines.find((item) => item.id === rutin);

  return (
    <Screen>
      {routine ? (
        <>
          <AppText accessibilityRole="header" variant="heading">{routine.title}</AppText>
          <AppText tint={color.muted}>Antrenman başladı. Rutin hedefleri aşağıda.</AppText>
          {routine.exercises.map(({ name, targets }) => <ExerciseSets key={name} name={name} sets={targets} />)}
        </>
      ) : rutin ? (
        <Feedback kind="error" title="Rutin bulunamadı" />
      ) : (
        <Feedback kind="empty" title="Boş antrenman başladı" message="Set kaydı bu prototipte henüz hazır değil." />
      )}
    </Screen>
  );
}
