import { useState } from 'react';
import { View } from 'react-native';
import { usePlanning } from '../../src/planning/PlanningProvider';
import { AppText, Button, Feedback, Screen } from '../../src/ui/components';
import { Choice } from '../../src/ui/fields';
import { space } from '../../src/ui/theme';
import { formatWorkoutDate, HistoryList } from '../../src/workouts/cards';
import type { WorkoutRecord } from '../../src/workouts/record';

function FilteredHistory({ records }: { records: WorkoutRecord[] }) {
  const [date, setDate] = useState('');
  const [exercise, setExercise] = useState('');
  const [open, setOpen] = useState(false);
  const dates = [...new Set(records.map(r => r.date))].sort().reverse();
  const names = new Map(records.flatMap(r => r.exercises.map(e => [e.exerciseId, e.name] as const)));
  const filtered = records.filter(r => (!date || r.date === date) && (!exercise || r.exercises.some(e => e.exerciseId === exercise)));
  const row = { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm };
  return <>
    <Button label={open ? 'Filtreleri kapat' : 'Tarih ve egzersiz filtreleri'} variant="secondary" onPress={() => setOpen(!open)} />
    {open && <>
      <AppText variant="title">Tarih</AppText>
      <View style={row}>
        <Choice label="Tüm tarihler" selected={!date} onPress={() => setDate('')} />
        {dates.map(d => <Choice key={d} label={formatWorkoutDate(d)} selected={d === date} onPress={() => setDate(d)} />)}
      </View>
      <AppText variant="title">Egzersiz</AppText>
      <View style={row}>
        <Choice label="Tüm egzersizler" selected={!exercise} onPress={() => setExercise('')} />
        {[...names].map(([id, name]) => <Choice key={id} label={name} selected={id === exercise} onPress={() => setExercise(id)} />)}
      </View>
    </>}
    {!!(date || exercise) && <>
      <AppText>{[date && formatWorkoutDate(date), names.get(exercise)].filter(Boolean).join(' · ')}</AppText>
      <Button label="Filtreleri temizle" variant="text" onPress={() => { setDate(''); setExercise(''); }} />
    </>}
    {filtered.length ? <HistoryList records={filtered} /> : <Feedback kind="empty" title="Filtrelere uygun antrenman yok" />}
  </>;
}

export default function HistoryScreen() {
  const { state, retry } = usePlanning();
  return (
    <Screen title="Geçmiş">
      {state.kind === 'loading' && <Feedback kind="loading" title="Kayıtlar yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Kayıtlar yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && (state.data.records?.length ? <FilteredHistory records={state.data.records} /> : <Feedback kind="empty" title="Henüz kayıtlı antrenman yok" />)}
    </Screen>
  );
}
