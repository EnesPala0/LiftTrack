import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card } from '../ui/components';
import { IconButton, TextField } from '../ui/fields';
import { color, space } from '../ui/theme';
import { parseTarget } from './model';

export type DraftSet = { key: number; kg: string; reps: string };

export function RoutineExerciseCard({
  name, targets, expanded, onToggle, onRemove, onChange, makeSet,
}: {
  name: string;
  targets: DraftSet[];
  expanded: boolean;
  onToggle: () => void;
  onRemove: () => void;
  onChange: (change: (targets: DraftSet[]) => DraftSet[]) => void;
  makeSet: () => DraftSet;
}) {
  const first = targets[0];
  const canCopy = Boolean(parseTarget(first.kg, first.reps));

  function copyTargets() {
    onChange(([source, ...rest]) => [
      source,
      ...rest.map((set) => ({ ...set, kg: source.kg, reps: source.reps })),
    ]);
  }

  function addSet() {
    const target = makeSet();
    onChange((items) => {
      const [source] = items;
      const values = parseTarget(source.kg, source.reps) ? { kg: source.kg, reps: source.reps } : {};
      return [...items, { ...target, ...values }];
    });
  }

  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}, ${targets.length} set`}
        accessibilityState={{ expanded }}
        onPress={onToggle}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <View style={styles.grow}>
          <AppText variant="title">{name}</AppText>
          <AppText variant="mono" tint={color.muted}>{targets.length} set</AppText>
        </View>
        <MaterialIcons name={expanded ? 'expand-less' : 'expand-more'} size={24} color={expanded ? color.accent : color.muted} accessible={false} />
      </Pressable>
      {expanded && (
        <View style={styles.body}>
          {targets.map((target, index) => (
            <View style={styles.target} key={target.key}>
              <View style={styles.row}>
                <AppText variant="mono" tint={color.muted} style={styles.grow}>Set {index + 1}</AppText>
                {targets.length > 1 && (
                  <IconButton
                    name="remove"
                    label={`${name}, set ${index + 1} sil`}
                    onPress={() => onChange((items) => items.length > 1 ? items.filter(({ key }) => key !== target.key) : items)}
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
                        onChangeText={(value) => onChange((items) => items.map((item) => (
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
                  onPress={copyTargets}
                />
              )}
            </View>
          ))}
          <View style={styles.actions}>
            <Button variant="secondary" icon="add" label="Set ekle" onPress={addSet} />
            <Button variant="text" label="Bitti" accessibilityLabel={`${name} kartını kapat`} onPress={onToggle} />
            <IconButton name="close" label={`${name} egzersizini çıkar`} onPress={onRemove} />
          </View>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', gap: space.md,
    minHeight: 64, padding: space.md,
  },
  pressed: { backgroundColor: color.raised },
  body: { padding: space.md, gap: space.md, borderTopWidth: 1, borderTopColor: color.border },
  target: { gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space.sm },
  grow: { flex: 1 },
});
