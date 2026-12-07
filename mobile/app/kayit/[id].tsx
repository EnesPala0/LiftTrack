import { useState } from 'react';
import { Alert } from 'react-native';
import { RecordEditor } from '../../src/workouts/RecordEditor';
import { useSave } from '../../src/planning/useSave';
import { DetailScreen } from '../../src/ui/DetailScreen';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { AppText, Button, Feedback } from '../../src/ui/components';
import { color } from '../../src/ui/theme';
import { ExerciseSets, formatWorkoutDate } from '../../src/workouts/cards';
import { usePlanning } from '../../src/planning/PlanningProvider';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [editing, setEditing] = useState(false);
  const router = useRouter();
  const { save, saving, saveFailed } = useSave();
  const { state, retry, deleteRecord } = usePlanning();
  const record = state.kind === "ready" && state.data.records?.find(item => item.id === id);

  return (
    <DetailScreen title={editing ? "Kaydı düzenle" : "Antrenman detayı"} fallback="/gecmis">
      {state.kind === "loading" ? <Feedback kind="loading" title="Kayıt yükleniyor…" /> : state.kind === "error" ? <Feedback kind="error" title="Kayıt yüklenemedi" onRetry={retry} /> : record && editing ? <RecordEditor key={record.id} record={record} close={() => setEditing(false)} /> : record ? (
        <>
          <AppText accessibilityRole="header" variant="heading">{record.title}</AppText>
          <AppText tint={color.muted}>{formatWorkoutDate(record.date)}</AppText>
          <AppText variant="mono" tint={color.muted}>{record.durationMinutes} dk</AppText>
          {record.note && <AppText>{record.note}</AppText>}
          {record.exercises.map(({ name, sets }) => <ExerciseSets key={name} name={name} sets={sets} />)}
          <Button label="Kaydı düzenle" disabled={saving} variant="secondary" onPress={() => setEditing(true)} />
          <Button label="Kaydı sil" variant="text" disabled={saving} onPress={() => Alert.alert(
            'Antrenman silinsin mi?', record.title + ' geçmişinden kalıcı olarak silinecek.',
            [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Sil', style: 'destructive', onPress: () =>
              void save(() => deleteRecord(record.id), () => router.dismissTo('/gecmis')) }],
          )} />
          {saveFailed && <Feedback kind="error" title="Kayıt silinemedi. Tekrar dene." />}
        </>
      ) : (
        <Feedback kind="error" title="Antrenman kaydı bulunamadı" />
      )}
    </DetailScreen>
  );
}
