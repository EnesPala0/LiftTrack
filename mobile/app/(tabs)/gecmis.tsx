import { Feedback, Screen } from '../../src/ui/components';
import { HistoryList } from '../../src/workouts/cards';
import { usePlanning } from '../../src/planning/PlanningProvider';

export default function HistoryScreen() {
  const { state, retry } = usePlanning();
  return (
    <Screen title="Geçmiş">
      {state.kind === "loading" && <Feedback kind="loading" title="Kayıtlar yükleniyor…" />}
      {state.kind === "error" && <Feedback kind="error" title="Kayıtlar yüklenemedi" onRetry={retry} />}
      {state.kind === "ready" && (state.data.records?.length ? <HistoryList records={state.data.records} /> : <Feedback kind="empty" title="Henüz kayıtlı antrenman yok" />)}
    </Screen>
  );
}
