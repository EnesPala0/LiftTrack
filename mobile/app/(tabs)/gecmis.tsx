import { Screen } from '../../src/ui/components';
import { HistoryList } from '../../src/workouts/cards';
import { workoutHistory } from '../../src/workouts/mock';

export default function HistoryScreen() {
  return (
    <Screen title="Geçmiş" subtitle="Örnek antrenman kayıtları">
      <HistoryList records={workoutHistory} />
    </Screen>
  );
}
