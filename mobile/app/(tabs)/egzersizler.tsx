import { Feedback, Screen } from '../../src/ui/components';

export default function ExercisesScreen() {
  return (
    <Screen title="Egzersizler">
      <Feedback kind="empty" title="Egzersiz kütüphanesi" message="Kütüphane bu prototipte henüz hazır değil." />
    </Screen>
  );
}
