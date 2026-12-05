import { useRouter } from 'expo-router';
import { AppText, Button, Feedback, Screen, Section } from '../../src/ui/components';
import { color } from '../../src/ui/theme';
import { HistoryList, RoutineCard } from '../../src/workouts/cards';
import { useHomeData } from '../../src/workouts/useHomeData';

export default function HomeScreen() {
  const router = useRouter();
  const { state, retry } = useHomeData();

  return (
    <Screen
      title="Ana Sayfa"
      subtitle="LiftTrack"
      right={<AppText variant="small" tint={color.muted}>Örnek veriler</AppText>}
    >
      <Button
        label="Boş antrenman başlat"
        icon="play-arrow"
        onPress={() => router.push('/antrenman')}
      />

      {state.kind === 'loading' && <Feedback kind="loading" title="Ana sayfa yükleniyor…" />}
      {state.kind === 'error' && (
        <Feedback
          kind="error"
          title="Ana sayfa yüklenemedi"
          message="Rutinleri ve geçmişi görmek için tekrar dene."
          onRetry={retry}
        />
      )}
      {state.kind === 'ready' && (
        <>
          <Section
            title="Planlanan rutin"
            action={<Button label="Tüm rutinler" variant="text" onPress={() => router.navigate('/rutinler')} />}
          >
            {state.data.plannedRoutine ? (
              <RoutineCard routine={state.data.plannedRoutine} planned />
            ) : (
              <Feedback kind="empty" title="Planlanan rutin yok" message="Gün atadığın rutin burada görünür." />
            )}
          </Section>
          <Section
            title="Yakın geçmiş"
            action={<Button label="Tüm geçmiş" variant="text" onPress={() => router.navigate('/gecmis')} />}
          >
            {state.data.recent.length ? (
              <HistoryList records={state.data.recent} />
            ) : (
              <Feedback kind="empty" title="Henüz antrenman kaydı yok" message="Tamamladığın antrenmanlar burada görünür." />
            )}
          </Section>
        </>
      )}
    </Screen>
  );
}
