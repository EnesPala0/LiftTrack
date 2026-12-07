import { useState } from 'react';
import { View } from 'react-native';
import { parseTarget } from '../planning/model';
import { usePlanning } from '../planning/PlanningProvider';
import { useSave } from '../planning/useSave';
import { AppText, Button, Feedback, Section } from '../ui/components';
import { TextField } from '../ui/fields';
import { space } from '../ui/theme';
import type { WorkoutRecord } from './record';

export function RecordEditor({ record, close }: { record: WorkoutRecord; close: () => void }) {
  const { editRecord } = usePlanning();
  const { save, saving, saveFailed } = useSave();
  const [note, setNote] = useState(record.note ?? '');
  const [draft, setDraft] = useState(() => record.exercises.map(e => e.sets.map(s => ({
    kg: String(s.kg).replace('.', ','), reps: String(s.reps),
  }))));
  const [error, setError] = useState('');

  function change(e: number, s: number, field: 'kg' | 'reps', value: string) {
    setError('');
    setDraft(previous => previous.map((sets, i) => i === e
      ? sets.map((set, j) => j === s ? { ...set, [field]: value } : set) : sets));
  }

  function submit() {
    const exercises: WorkoutRecord['exercises'] = [];
    for (const [i, exercise] of record.exercises.entries()) {
      const sets = [];
      for (const [j, entry] of draft[i].entries()) {
        const set = parseTarget(entry.kg, entry.reps);
        if (!set) {
          setError(exercise.name + ', set ' + (j + 1) + ' için geçerli kg ve tekrar gir.');
          return;
        }
        sets.push({ ...exercise.sets[j], ...set });
      }
      exercises.push({ ...exercise, sets });
    }
    void save(() => editRecord({ ...record, exercises, note: note.trim() || undefined }), close);
  }

  return <>
    {record.exercises.map((e, i) => <Section key={e.exerciseId} title={e.name}>
      {draft[i].map((s, j) => <View key={j} style={{ gap: space.sm }}>
        <AppText variant="title">Set {j + 1}</AppText>
        <TextField label="Kg" accessibilityLabel={e.name + ', set ' + (j + 1) + ', kg'} numeric editable={!saving} keyboardType="decimal-pad" value={s.kg} onChangeText={value => change(i, j, 'kg', value)} />
        <TextField label="Tekrar" accessibilityLabel={e.name + ', set ' + (j + 1) + ', tekrar'} numeric editable={!saving} keyboardType="number-pad" value={s.reps} onChangeText={value => change(i, j, 'reps', value)} />
      </View>)}
    </Section>)}
    <TextField label="Antrenman notu" multiline editable={!saving} value={note} onChangeText={setNote} />
    {!!error && <Feedback kind="error" title={error} />}
    {saveFailed && <Feedback kind="error" title="Değişiklikler kaydedilemedi. Tekrar dene." />}
    <Button label="Değişiklikleri kaydet" onPress={submit} disabled={saving} />
    <Button label="Vazgeç" variant="secondary" onPress={close} disabled={saving} />
  </>;
}
