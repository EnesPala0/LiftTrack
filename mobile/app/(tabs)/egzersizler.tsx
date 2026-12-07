import { useRouter } from 'expo-router';
import { ExerciseList } from '../../src/planning/ExerciseList';
import { usePlanning } from '../../src/planning/PlanningProvider';
import { Button, Feedback, Screen } from '../../src/ui/components';

export default function ExercisesScreen() {
  const router = useRouter();
  const { state, exercises, retry } = usePlanning();

  return (
    <Screen title="Egzersizler">
      {state.kind === 'loading' && <Feedback kind="loading" title="Egzersizler yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Egzersizler yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && (
        <>
          <Button icon="add" label="Özel egzersiz oluştur" onPress={() => router.push('/yeni-egzersiz')} />
          <ExerciseList
            exercises={exercises}
            onSelect={({ id }) => router.push({ pathname: '/egzersiz/[id]', params: { id } })}
          />
        </>
      )}
    </Screen>
  );
}
