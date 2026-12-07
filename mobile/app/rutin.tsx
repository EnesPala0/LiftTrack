import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Keyboard, Modal, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Feedback, Screen, Section } from '../src/ui/components';
import { Choice, IconButton, TextField } from '../src/ui/fields';
import { color, space } from '../src/ui/theme';
import { ExerciseList } from '../src/planning/ExerciseList';
import { usePlanning } from '../src/planning/PlanningProvider';
import { localId, parseTarget, weekdays, type Exercise, type Routine, type SetTarget, type Weekday } from '../src/planning/model';
import { useSave } from '../src/planning/useSave';

type DraftSet = { key: number; kg: string; reps: string };
type DraftExercise = { exerciseId: string; targets: DraftSet[] };
const days = [...weekdays.slice(1), weekdays[0]];
const dayLabels = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export default function RoutineRoute() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { state, retry } = usePlanning();
  const routine = state.kind === 'ready' ? state.data.routines.find((item) => item.id === id) : undefined;

  return (
    <>
      <Stack.Screen options={{ title: id ? 'Rutini düzenle' : 'Yeni rutin' }} />
      {state.kind === 'loading' && <Screen><Feedback kind="loading" title="Rutinler yükleniyor…" /></Screen>}
      {state.kind === 'error' && <Screen><Feedback kind="error" title="Rutinler yüklenemedi" onRetry={retry} /></Screen>}
      {state.kind === 'ready' && (
        id && !routine
          ? <Screen><Feedback kind="error" title="Rutin bulunamadı" /></Screen>
          : <RoutineEditor key={id ?? 'new'} routine={routine} />
      )}
    </>
  );
}

function RoutineEditor({ routine }: { routine?: Routine }) {
  const router = useRouter();
  const { exercises, saveRoutine } = usePlanning();
  const { saving, saveFailed, save } = useSave();
  const [title, setTitle] = useState(routine?.title ?? '');
  const [day, setDay] = useState<Weekday | undefined>(routine?.day);
  const [draft, setDraft] = useState<DraftExercise[]>(() => routine?.exercises.map((item) => ({
    exerciseId: item.exerciseId,
    targets: item.targets.map(({ kg, reps }, index) => ({ key: index, kg: String(kg).replace('.', ','), reps: String(reps) })),
  })) ?? []);
  const [id] = useState(() => routine?.id ?? localId('routine'));
  const nextSet = useRef(Math.max(0, ...draft.map(({ targets }) => targets.length)));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [validation, setValidation] = useState('');
  const available = exercises.filter(({ id: exerciseId }) => !draft.some((item) => item.exerciseId === exerciseId));

  function newSet(): DraftSet {
    return { key: nextSet.current++, kg: '', reps: '' };
  }

  function addExercise(exercise: Exercise) {
    const target = newSet();
    setDraft((items) => (
      items.some(({ exerciseId }) => exerciseId === exercise.id)
        ? items
        : [...items, { exerciseId: exercise.id, targets: [target] }]
    ));
    setPickerOpen(false);
  }

  function updateTargets(exerciseId: string, change: (targets: DraftSet[]) => DraftSet[]) {
    setDraft((items) => items.map((item) => (
      item.exerciseId === exerciseId ? { ...item, targets: change(item.targets) } : item
    )));
  }

  function submit() {
    const cleanTitle = title.trim();
    if (!cleanTitle) { setValidation('Rutin adını gir.'); return; }
    if (!draft.length) { setValidation('En az bir egzersiz ekle.'); return; }

    const savedExercises: Routine['exercises'] = [];
    for (const item of draft) {
      const targets: SetTarget[] = [];
      for (const [index, set] of item.targets.entries()) {
        const target = parseTarget(set.kg, set.reps);
        if (!target) {
          const name = exercises.find((exercise) => exercise.id === item.exerciseId)?.name;
          setValidation(`${name ?? 'Egzersiz'}, set ${index + 1} için geçerli bir kg ve pozitif tam sayı tekrar gir.`);
          return;
        }
        targets.push(target);
      }
      savedExercises.push({ exerciseId: item.exerciseId, targets });
    }

    setValidation('');
    Keyboard.dismiss();
    void save(() => saveRoutine({ id, title: cleanTitle, day, exercises: savedExercises }), () => router.back());
  }

  return (
    <>
      <Screen aboveScroll={
        <TextField
          label="Rutin adı"
          placeholder="Örn. Bacak günü"
          maxLength={80}
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          value={title}
          onChangeText={setTitle}
        />
      }>
        <Section title="Haftanın günü">
          <AppText tint={color.muted}>İsteğe bağlı. Seçili güne tekrar dokunarak kaldırabilirsin.</AppText>
          <View style={styles.choices}>
            {days.map((item, index) => (
              <Choice
                key={item}
                label={dayLabels[index]}
                accessibilityLabel={item}
                selected={day === item}
                onPress={() => setDay(day === item ? undefined : item)}
              />
            ))}
          </View>
        </Section>
        <Section title="Egzersizler">
          {draft.map(({ exerciseId, targets }) => {
            const name = exercises.find((exercise) => exercise.id === exerciseId)?.name ?? 'Egzersiz';
            const first = targets[0];
            const canCopy = !!parseTarget(first.kg, first.reps);
            return (
              <Card key={exerciseId}>
                <View style={styles.exercise}>
                  <View style={styles.row}>
                    <AppText variant="title" style={styles.grow}>{name}</AppText>
                    <IconButton
                      name="close"
                      label={`${name} egzersizini çıkar`}
                      onPress={() => setDraft((items) => items.filter((item) => item.exerciseId !== exerciseId))}
                    />
                  </View>
                  {targets.map((target, index) => (
                    <View style={styles.target} key={target.key}>
                      <View style={styles.row}>
                        <AppText variant="mono" tint={color.muted} style={styles.grow}>Set {index + 1}</AppText>
                        {targets.length > 1 && (
                          <IconButton
                            name="remove"
                            label={`${name}, set ${index + 1} sil`}
                            onPress={() => updateTargets(exerciseId, (items) => items.filter(({ key }) => key !== target.key))}
                          />
                        )}
                      </View>
                      <View style={styles.row}>
                        {(['kg', 'reps'] as const).map((field) => {
                          const label = field === 'kg' ? 'Hedef kg' : 'Hedef tekrar';
                          return (
                            <View key={field} style={styles.grow}>
                              <TextField
                                label={label}
                                accessibilityLabel={`${name}, set ${index + 1}, ${label}`}
                                numeric
                                inputMode={field === 'kg' ? 'decimal' : 'numeric'}
                                value={target[field]}
                                onChangeText={(value) => updateTargets(exerciseId, (items) => items.map((item) => (
                                  item.key === target.key ? { ...item, [field]: value } : item
                                )))}
                              />
                            </View>
                          );
                        })}
                      </View>
                      {index === 0 && targets.length > 1 && (
                        <Button
                          variant="secondary"
                          icon="content-copy"
                          label="İlk seti diğerlerine uygula"
                          accessibilityLabel={`${name}, ilk seti diğerlerine uygula`}
                          disabled={!canCopy}
                          onPress={() => updateTargets(exerciseId, ([source, ...rest]) => [
                            source,
                            ...rest.map((set) => ({ ...set, kg: source.kg, reps: source.reps })),
                          ])}
                        />
                      )}
                    </View>
                  ))}
                  <Button variant="secondary" icon="add" label="Set ekle" onPress={() => {
                    const target = newSet();
                    updateTargets(exerciseId, (items) => [
                      ...items,
                      canCopy ? { ...target, kg: first.kg, reps: first.reps } : target,
                    ]);
                  }} />
                </View>
              </Card>
            );
          })}
          <Button variant="secondary" icon="add" label="Egzersiz ekle" onPress={() => {
            Keyboard.dismiss();
            setPickerOpen(true);
          }} />
        </Section>
        {validation ? <Feedback kind="error" title={validation} /> : null}
        {saveFailed && <Feedback kind="error" title="Rutin kaydedilemedi" message="Girdilerin duruyor. Kaydetmeyi tekrar dene." />}
        <Button label={saving ? 'Kaydediliyor…' : 'Rutini kaydet'} disabled={saving} onPress={submit} />
      </Screen>
      {pickerOpen && (
        <Modal onRequestClose={() => setPickerOpen(false)} animationType="slide" presentationStyle="fullScreen">
          <Screen title="Egzersiz seç" modal right={<IconButton name="close" label="Seçimi kapat" onPress={() => setPickerOpen(false)} />}>
            <ExerciseList exercises={available} onSelect={addExercise} picking />
          </Screen>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  exercise: { padding: space.md, gap: space.md },
  target: { borderTopWidth: 1, borderTopColor: color.border, paddingTop: space.sm, gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  grow: { flex: 1 },
});
