import { Screen } from '../../src/ui/components';
import { RoutineCard } from '../../src/workouts/cards';
import { routines } from '../../src/workouts/mock';

export default function RoutinesScreen() {
  return (
    <Screen title="Rutinler" subtitle="Örnek rutinler">
      {routines.map((routine) => <RoutineCard key={routine.id} routine={routine} />)}
    </Screen>
  );
}
