import { useRouter } from 'expo-router';
import { Button, Feedback, Screen, Section } from '../../src/ui/components';
import { HistoryList, RoutineCard } from '../../src/workouts/cards';
import { useHomeData } from '../../src/workouts/useHomeData';

export default function HomeScreen() {
  const router = useRouter();
  const { kind, planned, recent, retry } = useHomeData();

  return (
    <Screen title="Ana Sayfa" subtitle="LiftTrack">
      <Button
        label="Boş antrenman başlat"
        icon="play-arrow"
        onPress={() => router.push('/antrenman')}
      />

      {kind === 'loading' && <Feedback kind="loading" title="Rutinler yükleniyor…" />}
      {kind === 'error' && (
        <Feedback
          kind="error"
          title="Rutinler yüklenemedi"
          message="Planlanan rutinleri görmek için tekrar dene."
          onRetry={retry}
        />
      )}
      {kind === 'ready' && (
        <Section
          title="Bugünün planı"
          action={<Button label="Tüm rutinler" variant="text" onPress={() => router.navigate('/rutinler')} />}
        >
          {planned.length ? planned.map((routine) => <RoutineCard key={routine.id} routine={routine} planned />) : (
            <Feedback kind="empty" title="Bugün için rutin yok" message="Bugüne atadığın rutinler burada görünür." />
          )}
        </Section>
      )}
      {kind === 'ready' && <Section
        title="Son antrenmanlar"
        action={<Button label="Tüm geçmiş" variant="text" onPress={() => router.navigate('/gecmis')} />}
      >
        {recent.length ? <HistoryList records={recent} /> : (
          <Feedback kind="empty" title="Henüz antrenman kaydı yok" message="Tamamladığın antrenmanlar burada görünür." />
        )}
      </Section>}
    </Screen>
  );
}
