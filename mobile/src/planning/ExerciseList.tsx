import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Card, Feedback, IconTile } from '../ui/components';
import { Choice, TextField } from '../ui/fields';
import { color, space } from '../ui/theme';
import { exerciseSearchKey, muscleGroups, type Exercise } from './model';

export function ExerciseList({ exercises, onSelect, picking = false }: {
  exercises: Exercise[];
  onSelect: (exercise: Exercise) => void;
  picking?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Exercise['group']>();
  const term = exerciseSearchKey(query);
  const results = exercises.filter((exercise) => (
    (!group || exercise.group === group) &&
    exerciseSearchKey([exercise.name, exercise.equipment, ...(exercise.aliases ?? [])].join(' ')).includes(term)
  ));

  return (
    <View style={styles.list}>
      <TextField
        label="Egzersiz ara"
        placeholder="Egzersiz adı veya ekipman"
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
        autoCorrect={false}
      />
      <View style={styles.choices}>
        <Choice label="Tümü" selected={!group} onPress={() => setGroup(undefined)} />
        {muscleGroups.map((item) => (
          <Choice key={item} label={item} selected={group === item} onPress={() => setGroup(item)} />
        ))}
      </View>
      {results.length ? (
        <Card>
          {results.map((exercise, index) => (
            <Pressable
              key={exercise.id}
              accessibilityRole="button"
              accessibilityLabel={picking ? `${exercise.name} ekle` : undefined}
              onPress={() => onSelect(exercise)}
              style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && styles.pressed]}
            >
              <IconTile name="fitness-center" />
              <View style={styles.copy}>
                <AppText variant="title">{exercise.name}</AppText>
                <AppText variant="small" tint={color.muted}>
                  {exercise.group} · {exercise.equipment}{exercise.id.startsWith('custom-') ? ' · Özel' : ''}
                </AppText>
              </View>
              <MaterialIcons name={picking ? 'add' : 'chevron-right'} size={22} color={color.muted} accessible={false} />
            </Pressable>
          ))}
        </Card>
      ) : (
        <Feedback
          kind="empty"
          title={exercises.length ? 'Eşleşen egzersiz yok' : 'Eklenebilecek egzersiz kalmadı'}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.md },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: space.md,
    padding: space.md, minHeight: 60,
  },
  copy: { flex: 1, gap: space.xs },
  divider: { borderTopWidth: 1, borderTopColor: color.border },
  pressed: { backgroundColor: color.raised },
});
