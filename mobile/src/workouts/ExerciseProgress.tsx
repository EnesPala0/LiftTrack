import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import type { SetTarget } from '../planning/model';
import { AppText, Button, Card, Feedback, Section } from '../ui/components';
import { color, space } from '../ui/theme';
import { formatWorkoutDate } from './cards';
import type { WorkoutRecord } from './record';

const number = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 10 });

function stronger(a: SetTarget, b: SetTarget) {
  return b.kg > a.kg || (b.kg === a.kg && b.reps > a.reps) ? b : a;
}

function setLabel(set: SetTarget) {
  return number.format(set.kg) + ' kg × ' + set.reps + ' tekrar';
}

function comparison(current: SetTarget, previous: SetTarget) {
  if (current.kg !== previous.kg) {
    const change = current.kg - previous.kg;
    return 'En yüksek ağırlık ' + number.format(Math.abs(change)) + ' kg ' + (change > 0 ? 'arttı.' : 'azaldı.');
  }
  const change = current.reps - previous.reps;
  if (!change) return 'Aynı ağırlık ve tekrar sayısı.';
  return number.format(current.kg) + ' kg ile ' + Math.abs(change) + ' tekrar ' + (change > 0 ? 'fazla.' : 'az.');
}

export function ExerciseProgress({ exerciseId, records }: { exerciseId: string; records: WorkoutRecord[] }) {
  const router = useRouter();
  const [limit, setLimit] = useState(5);
  const sessions = records.flatMap(record => {
    const exercise = record.exercises.find(e => e.exerciseId === exerciseId);
    if (!exercise?.sets.length) return [];
    return [{ record, sets: exercise.sets, best: exercise.sets.reduce(stronger) }];
  }).sort((a, b) => b.record.date.localeCompare(a.record.date));
  if (!sessions.length) return <Feedback kind="empty" title="Henüz performans kaydı yok" message="Bu egzersizle bir antrenman kaydettiğinde tamamladığın setleri burada göreceksin." />;

  const best = sessions.map(s => s.best).reduce(stronger);
  return <>
    <Section title="En iyi kayıtlı set">
      <AppText variant="heading" tint={color.accent}>{setLabel(best)}</AppText>
      <AppText tint={color.muted}>En yüksek kg, eşitse o ağırlıktaki en yüksek tekrar.</AppText>
    </Section>
    {sessions.length >= 2 && <Section title="Son iki antrenman">
      <AppText>{comparison(sessions[0].best, sessions[1].best)}</AppText>
      <AppText variant="mono">{setLabel(sessions[1].best)} → {setLabel(sessions[0].best)}</AppText>
    </Section>}
    <Section title="Performans geçmişi">
      {sessions.slice(0, limit).map(({ record, sets }) => <Card key={record.id}>
        <View style={{ padding: space.lg, gap: space.sm }}>
          <AppText variant="title">{record.title}</AppText>
          <AppText tint={color.muted}>{formatWorkoutDate(record.date)}</AppText>
          {sets.map((set, index) => <AppText key={index} variant="mono">Set {index + 1} · {setLabel(set)}</AppText>)}
          <Button label="Antrenmanı aç" variant="text" onPress={() => router.push({ pathname: '/kayit/[id]', params: { id: record.id } })} />
        </View>
      </Card>)}
      {sessions.length > limit && <Button label="Daha eski antrenmanları göster" variant="secondary" onPress={() => setLimit(n => n + 5)} />}
    </Section>
  </>;
}
