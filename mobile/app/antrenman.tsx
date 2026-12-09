import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, View } from 'react-native';
import { ExerciseList } from '../src/planning/ExerciseList';
import { usePlanning } from '../src/planning/PlanningProvider';
import { localId, parseTarget, type Routine, type SetTarget } from '../src/planning/model';
import { useSave } from '../src/planning/useSave';
import { AppText, Button, Feedback, Section } from '../src/ui/components';
import { DetailScreen } from '../src/ui/DetailScreen';
import { TextField } from '../src/ui/fields';
import { space } from '../src/ui/theme';
import { ExerciseSets } from '../src/workouts/cards';
import type { WorkoutRecord } from '../src/workouts/record';

type SetEntry = { target?: SetTarget; kg: string; reps: string; done: boolean };
type Movement = { id: string; name: string; sets: SetEntry[] };
const newSet = (target?: SetTarget): SetEntry => ({ target, kg: '', reps: '', done: false });

export default function WorkoutScreen() {
  const { rutin } = useLocalSearchParams<{ rutin?: string }>();
  const { state, retry } = usePlanning();
  const routine = state.kind === 'ready' ? state.data.routines.find(r => r.id === rutin) : undefined;
  if (state.kind === 'ready' && (!rutin || routine)) {
    return <Session key={rutin ?? 'empty'} routine={routine} history={state.data.records ?? []} />;
  }
  return <DetailScreen title="Aktif antrenman" fallback="/">
    {state.kind === 'loading' ? <Feedback kind="loading" title="Antrenman yükleniyor…" /> :
      <Feedback kind="error" title={state.kind === 'error' ? 'Antrenman yüklenemedi' : 'Rutin bulunamadı'} onRetry={state.kind === 'error' ? retry : undefined} />}
  </DetailScreen>;
}

function RestTimer() {
  const [end, setEnd] = useState(0);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!end) return;
    const timer = setInterval(() => {
      const time = Date.now();
      setNow(time);
      if (time >= end) setEnd(0);
    }, 500);
    return () => clearInterval(timer);
  }, [end]);
  return <Section title="Dinlenme">
    {end > 0 ? <Button variant="secondary" label={Math.max(0, Math.ceil((end - now) / 1000)) + ' sn · Durdur'} onPress={() => setEnd(0)} /> :
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {[60, 90, 120].map(seconds => <Button key={seconds} variant="secondary" label={seconds + ' sn'} onPress={() => {
          const time = Date.now();
          setNow(time);
          setEnd(time + seconds * 1000);
        }} />)}
      </View>}
  </Section>;
}

function Session({ routine, history }: { routine?: Routine; history: WorkoutRecord[] }) {
  const { exercises, saveRecord } = usePlanning();
  const { save, saving, saveFailed } = useSave();
  const router = useRouter();
  const [start] = useState(Date.now);
  const [id] = useState(() => localId('workout'));
  const [movements, setMovements] = useState<Movement[]>(() => (routine?.exercises ?? []).map(e => ({
    id: e.exerciseId, name: exercises.find(x => x.id === e.exerciseId)?.name ?? 'Egzersiz',
    sets: e.targets.map(newSet),
  })));
  const [picking, setPicking] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState<WorkoutRecord>();
  const [note, setNote] = useState('');

  function changeSets(id: string, change: (sets: SetEntry[]) => SetEntry[]) {
    setError('');
    setMovements(items => items.map(m => m.id === id ? { ...m, sets: change(m.sets) } : m));
  }
  function patch(id: string, index: number, values: Partial<SetEntry>) {
    changeSets(id, sets => sets.map((s, i) => i === index ? { ...s, ...values } : s));
  }
  function review() {
    const completed = movements.map(m => ({
      exerciseId: m.id, name: m.name, sets: m.sets.flatMap((s, slot) => s.done ? [{ ...parseTarget(s.kg, s.reps)!, ...(s.target && { slot, target: s.target }) }] : []),
    })).filter(m => m.sets.length);
    if (!completed.length) { setError('Özet için en az bir seti tamamla.'); return; }
    Keyboard.dismiss();
    const date = new Date(start);
    const day = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    setSummary({ id, routineId: routine?.id, title: routine?.title ?? 'Serbest antrenman', date: day,
      durationMinutes: Math.round((Date.now() - start) / 60000), exercises: completed });
  }

  const [plan, setPlan] = useState<'none' | 'new' | 'update'>('none');
  const [routineName, setRoutineName] = useState('');
  const [newRoutineId] = useState(() => localId('routine'));

  function selectedRoutine(record: WorkoutRecord): Routine | undefined {
    if (plan === 'new') return {
      id: newRoutineId, title: routineName.trim(),
      exercises: record.exercises.map(e => ({
        exerciseId: e.exerciseId, targets: e.sets.map(({ kg, reps }) => ({ kg, reps })),
      })),
    };
    if (plan === 'update' && routine) return {
      ...routine, exercises: routine.exercises.map(e => {
        const actual = record.exercises.find(m => m.exerciseId === e.exerciseId);
        return { ...e, targets: e.targets.map((target, index) => {
          const set = actual?.sets.find(s => s.slot === index);
          return set ? { kg: set.kg, reps: set.reps } : target;
        }) };
      }),
    };
  }

  if (summary) return <DetailScreen title="Antrenman özeti" fallback="/">
    <AppText variant="heading">{summary.title}</AppText>
    <AppText>{summary.durationMinutes} dk · Tamamlanan setler</AppText>
    {summary.exercises.map(e => <ExerciseSets key={e.exerciseId} name={e.name} sets={e.sets} />)}
    <TextField label="Antrenman notu (isteğe bağlı)" value={note} onChangeText={setNote} multiline />
    <Section title="Rutin seçimi">
      <Button variant={plan === 'none' ? 'primary' : 'secondary'} label="Yalnızca antrenmanı kaydet" onPress={() => setPlan('none')} />
      {routine && <Button variant={plan === 'update' ? 'primary' : 'secondary'} label="Tamamlanan rutin setlerinin hedeflerini güncelle" onPress={() => setPlan('update')} />}
      <Button variant={plan === 'new' ? 'primary' : 'secondary'} label="Tamamlanan setlerle yeni rutin oluştur" onPress={() => setPlan('new')} />
      {plan === 'new' && <TextField label="Yeni rutin adı" value={routineName} onChangeText={setRoutineName} />}
    </Section>
    {saveFailed && <Feedback kind="error" title="Kaydedilemedi. Tekrar dene." />}
    <Button label="Antrenmanı kaydet" disabled={saving || (plan === 'new' && !routineName.trim())} onPress={() => void save(
      () => saveRecord({ ...summary, note: note.trim() || undefined }, selectedRoutine(summary)),
      () => router.replace({ pathname: '/kayit/[id]', params: { id } }),
    )} />
    <Button label="Setlere dön" variant="secondary" disabled={saving} onPress={() => setSummary(undefined)} />
  </DetailScreen>;

  return <DetailScreen title="Aktif antrenman" fallback="/">
    <AppText variant="heading">{routine?.title ?? 'Serbest antrenman'}</AppText>
    {movements.length === 0 && <Feedback kind="empty" title="İlk egzersizini ekle" />}
    <Button label={picking ? 'Seçimi kapat' : 'Egzersiz ekle'} variant="secondary" onPress={() => setPicking(!picking)} />
    {picking && <ExerciseList picking exercises={exercises.filter(e => !movements.some(m => m.id === e.id))} onSelect={e => {
      Keyboard.dismiss();
      setMovements(items => items.some(m => m.id === e.id) ? items : [...items, { id: e.id, name: e.name, sets: [newSet()] }]);
      setPicking(false);
    }} />}
    {movements.map(m => {
      const previous = history.find(r => r.exercises.some(e => e.exerciseId === m.id))?.exercises.find(e => e.exerciseId === m.id);
      return <Section key={m.id} title={m.name}>
        {m.sets.map((s, i) => {
          const last = previous?.sets[i];
          return <View key={i} style={{ gap: space.sm }}>
            <AppText variant="title">Set {i + 1}</AppText>
            {s.target && <AppText>Hedef · {s.target.kg} kg × {s.target.reps}</AppText>}
            {last && <AppText>Önceki · {last.kg} kg × {last.reps}</AppText>}
            <TextField label="Gerçekleşen kg" numeric keyboardType="decimal-pad" editable={!s.done} value={s.kg} onChangeText={kg => patch(m.id, i, { kg })} />
            <TextField label="Gerçekleşen tekrar" numeric keyboardType="number-pad" editable={!s.done} value={s.reps} onChangeText={reps => patch(m.id, i, { reps })} />
            <Button label={s.done ? 'Tamamlandı · Düzenle' : 'Seti tamamla'} variant="secondary"
              disabled={!s.done && !parseTarget(s.kg, s.reps)} onPress={() => { Keyboard.dismiss(); patch(m.id, i, { done: !s.done }); }} />
          </View>;
        })}
        <Button label="Set ekle" variant="text" onPress={() => changeSets(m.id, sets => [...sets, newSet()])} />
      </Section>;
    })}
    {movements.length > 0 && <RestTimer />}
    {error && <Feedback kind="error" title={error} />}
    <Button label="Tamamlanan setleri gözden geçir" onPress={review} />
  </DetailScreen>;
}
