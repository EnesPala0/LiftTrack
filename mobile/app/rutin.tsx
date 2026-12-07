import { useLocalSearchParams, useRouter } from 'expo-router';
import { type ComponentProps, useRef, useState } from 'react';
import { Keyboard, Modal, StyleSheet, View } from 'react-native';
import { AppText, Button, Feedback, Screen, Section } from '../src/ui/components';
import { Choice, IconButton, TextField } from '../src/ui/fields';
import { color, space } from '../src/ui/theme';
import { ExerciseList } from '../src/planning/ExerciseList';
import { usePlanning } from '../src/planning/PlanningProvider';
import { type DraftSet, RoutineExerciseCard } from '../src/planning/RoutineExerciseCard';
import { localId, parseTarget, weekdays, type Exercise, type Routine, type SetTarget, type Weekday } from '../src/planning/model';
import { useSave } from '../src/planning/useSave';

type DraftExercise = { exerciseId: string; targets: DraftSet[] };
type RoutineHeader = Pick<ComponentProps<typeof Screen>, 'title' | 'left' | 'bottomInset'>;
const days = [...weekdays.slice(1), weekdays[0]];
const dayLabels = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

export default function RoutineRoute() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { state, retry } = usePlanning();
  const routine = state.kind === 'ready' ? state.data.routines.find((item) => item.id === id) : undefined;

  function goBack() {
    Keyboard.dismiss();
    if (router.canGoBack()) router.back();
    else router.replace('/rutinler');
  }

  const header = {
    title: id ? 'Rutini düzenle' : 'Yeni rutin',
    left: <IconButton name="arrow-back" label="Geri" onPress={goBack} />,
    bottomInset: true,
  };

  if (state.kind === 'ready' && (!id || routine)) {
    return <RoutineEditor key={id ?? 'new'} routine={routine} header={header} onDone={goBack} />;
  }

  return (
    <Screen {...header}>
      {state.kind === 'loading' && <Feedback kind="loading" title="Rutinler yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Rutinler yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && <Feedback kind="error" title="Rutin bulunamadı" />}
    </Screen>
  );
}

function RoutineEditor({ routine, header, onDone }: { routine?: Routine; header: RoutineHeader; onDone: () => void }) {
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
  const [expandedId, setExpandedId] = useState<string>();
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
    setExpandedId(exercise.id);
    setPickerOpen(false);
  }

  function toggleExercise(exerciseId: string) {
    Keyboard.dismiss();
    setExpandedId((current) => current === exerciseId ? undefined : exerciseId);
  }

  function removeExercise(exerciseId: string) {
    Keyboard.dismiss();
    setDraft((items) => items.filter((item) => item.exerciseId !== exerciseId));
    setExpandedId((current) => current === exerciseId ? undefined : current);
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
          setExpandedId(item.exerciseId);
          setValidation(`${name ?? 'Egzersiz'}, set ${index + 1} için geçerli bir kg ve pozitif tam sayı tekrar gir.`);
          return;
        }
        targets.push(target);
      }
      savedExercises.push({ exerciseId: item.exerciseId, targets });
    }

    setValidation('');
    Keyboard.dismiss();
    void save(() => saveRoutine({ id, title: cleanTitle, day, exercises: savedExercises }), onDone);
  }

  return (
    <>
      <Screen {...header} aboveScroll={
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
        <Section
          title="Egzersizler"
          action={(
            <Button variant="secondary" icon="add" label="Egzersiz ekle" onPress={() => {
              Keyboard.dismiss();
              setPickerOpen(true);
            }} />
          )}
        >
          {draft.map(({ exerciseId, targets }) => (
            <RoutineExerciseCard
              key={exerciseId}
              name={exercises.find((exercise) => exercise.id === exerciseId)?.name ?? 'Egzersiz'}
              targets={targets}
              expanded={expandedId === exerciseId}
              onToggle={() => toggleExercise(exerciseId)}
              onRemove={() => removeExercise(exerciseId)}
              onChange={(change) => updateTargets(exerciseId, change)}
              makeSet={newSet}
            />
          ))}
        </Section>
        {validation ? <Feedback kind="error" title={validation} /> : null}
        {saveFailed && <Feedback kind="error" title="Rutin kaydedilemedi" message="Girdilerin duruyor. Kaydetmeyi tekrar dene." />}
        <Button label={saving ? 'Kaydediliyor…' : 'Rutini kaydet'} disabled={saving} onPress={submit} />
      </Screen>
      {pickerOpen && (
        <Modal onRequestClose={() => setPickerOpen(false)} animationType="slide" presentationStyle="fullScreen">
          <Screen title="Egzersiz seç" bottomInset right={<IconButton name="close" label="Seçimi kapat" onPress={() => setPickerOpen(false)} />}>
            <ExerciseList exercises={available} onSelect={addExercise} picking />
          </Screen>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
