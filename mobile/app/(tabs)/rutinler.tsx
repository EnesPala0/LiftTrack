import { useRouter } from 'expo-router';
import { usePlanning } from '../../src/planning/PlanningProvider';
import { Button, Feedback, Screen, Section } from '../../src/ui/components';
import { Suggestions } from '../../src/planning/Suggestions';
import { RoutineCard } from '../../src/workouts/cards';

export default function RoutinesScreen() {
  const router = useRouter();
  const { state, retry } = usePlanning();

  return (
    <Screen title="Rutinler">
      {state.kind === 'loading' && <Feedback kind="loading" title="Rutinler yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Rutinler yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && (
        <>
          <Button icon="add" label="Yeni rutin oluştur" onPress={() => router.push('/rutin')} />
          <Section title="Kayıtlı rutinler">
            {state.data.routines.length ? (
              state.data.routines.map((routine) => <RoutineCard key={routine.id} routine={routine} />)
            ) : (
              <Feedback kind="empty" title="Henüz rutinin yok" message="İlk rutinine egzersiz ve set hedefleri ekle." />
            )}
          </Section>
          <Suggestions routines={state.data.routines} records={state.data.records ?? []} />
        </>
      )}
    </Screen>
  );
}
