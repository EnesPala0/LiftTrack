import { DetailScreen } from '../src/ui/DetailScreen';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { usePlanning } from '../src/planning/PlanningProvider';
import { equipmentOptions, localId, muscleGroups, searchText, type Exercise } from '../src/planning/model';
import { useSave } from '../src/planning/useSave';
import { Button, Feedback, Section } from '../src/ui/components';
import { Choice, TextField } from '../src/ui/fields';
import { space } from '../src/ui/theme';

export default function CreateExerciseScreen() {
  const router = useRouter();
  const { state, exercises, retry, addExercise } = usePlanning();
  const { saving, saveFailed, save } = useSave();
  const [name, setName] = useState('');
  const [group, setGroup] = useState<Exercise['group']>();
  const [equipment, setEquipment] = useState<Exercise['equipment']>();
  const [notes, setNotes] = useState('');
  const [validation, setValidation] = useState('');
  const [id] = useState(() => localId('custom'));

  function submit() {
    const title = name.trim().replace(/\s+/g, ' ');
    if (!title) { setValidation('Egzersiz adını gir.'); return; }
    if (!group || !equipment) { setValidation('Kas grubunu ve ekipmanı seç.'); return; }
    if (exercises.some((exercise) => searchText(exercise.name) === searchText(title))) {
      setValidation('Bu adla bir egzersiz zaten var.');
      return;
    }

    setValidation('');
    Keyboard.dismiss();
    const exercise = { id, name: title, group, equipment, notes: notes.trim() || undefined };
    void save(() => addExercise(exercise), () => router.back());
  }

  return (
    <DetailScreen title="Özel egzersiz oluştur" fallback="/egzersizler">
      {state.kind === 'loading' && <Feedback kind="loading" title="Egzersizler yükleniyor…" />}
      {state.kind === 'error' && <Feedback kind="error" title="Egzersizler yüklenemedi" onRetry={retry} />}
      {state.kind === 'ready' && (
        <>
          <TextField label="Egzersiz adı" placeholder="Örn. Tek kolla kablo çekişi" maxLength={80} value={name} onChangeText={setName} />
          <Section title="Kas grubu">
            <View style={styles.choices}>
              {muscleGroups.map((value) => <Choice key={value} label={value} selected={group === value} onPress={() => setGroup(value)} />)}
            </View>
          </Section>
          <Section title="Ekipman">
            <View style={styles.choices}>
              {equipmentOptions.map((value) => <Choice key={value} label={value} selected={equipment === value} onPress={() => setEquipment(value)} />)}
            </View>
          </Section>
          <TextField label="Teknik not (isteğe bağlı)" multiline maxLength={500} value={notes} onChangeText={setNotes} />
          {validation ? <Feedback kind="error" title={validation} /> : null}
          {saveFailed && <Feedback kind="error" title="Egzersiz kaydedilemedi" message="Girdilerin duruyor. Kaydetmeyi tekrar dene." />}
          <Button label={saving ? 'Kaydediliyor…' : 'Egzersizi kaydet'} disabled={saving} onPress={submit} />
        </>
      )}
    </DetailScreen>
  );
}

const styles = StyleSheet.create({
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
