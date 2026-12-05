import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, IconTile, Section } from '../ui/components';
import { color, space } from '../ui/theme';
import type { Routine, WorkoutRecord } from './mock';

const workoutDate = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const weight = new Intl.NumberFormat('tr-TR');

export function formatWorkoutDate(date: string) {
  return workoutDate.format(new Date(date));
}

export function RoutineCard({ routine, planned = false }: { routine: Routine; planned?: boolean }) {
  const router = useRouter();
  const totalSets = routine.exercises.reduce((sum, exercise) => sum + exercise.targets.length, 0);

  return (
    <Card>
      <View style={styles.routine}>
        <View style={styles.row}>
          <IconTile name={routine.day ? 'event' : 'fitness-center'} accent={planned} />
          <View style={styles.copy}>
            <AppText variant="title">{routine.title}</AppText>
            <AppText tint={planned ? color.accentText : color.muted} variant="small">
              {routine.day ?? 'Gün atanmamış'}
            </AppText>
          </View>
        </View>
        <View style={styles.routineDetails}>
          <AppText tint={color.muted}>
            {routine.exercises.map(({ name }) => name).join(' · ')}
          </AppText>
          <AppText tint={color.muted} variant="mono">
            {routine.exercises.length} egzersiz · {totalSets} set
          </AppText>
        </View>
        <Button
          label={planned ? 'Rutini başlat' : 'Başlat'}
          accessibilityLabel={`${routine.title} rutinini başlat`}
          variant="secondary"
          icon="play-arrow"
          onPress={() => router.push({ pathname: '/antrenman', params: { rutin: routine.id } })}
        />
      </View>
    </Card>
  );
}

export function HistoryList({ records }: { records: WorkoutRecord[] }) {
  const router = useRouter();
  return (
    <Card>
      {records.map((record, index) => (
        <Pressable
          accessibilityRole="button"
          key={record.id}
          onPress={() => router.push({ pathname: '/kayit/[id]', params: { id: record.id } })}
          style={({ pressed }) => [
            styles.historyRow, index > 0 && styles.divider, pressed && styles.pressed,
          ]}
        >
          <IconTile name="history" />
          <View style={styles.copy}>
            <AppText variant="title">{record.title}</AppText>
            <AppText variant="small" tint={color.muted}>
              {formatWorkoutDate(record.date)}
            </AppText>
            <AppText variant="mono" tint={color.muted}>{record.durationMinutes} dk</AppText>
          </View>
          <MaterialIcons name="chevron-right" color={color.muted} size={22} accessible={false} />
        </Pressable>
      ))}
    </Card>
  );
}

export function ExerciseSets({ name, sets }: { name: string; sets: { kg: number; reps: number }[] }) {
  return (
    <Section title={name}>
      <Card>
        {sets.map(({ kg, reps }, index) => (
          <View key={index} style={[styles.setRow, index > 0 && styles.divider]}>
            <AppText tint={color.muted}>Set {index + 1}</AppText>
            <AppText variant="mono">{weight.format(kg)} kg × {reps} tekrar</AppText>
          </View>
        ))}
      </Card>
    </Section>
  );
}

const styles = StyleSheet.create({
  routine: { padding: space.lg, gap: space.md },
  routineDetails: { gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  copy: { flex: 1, gap: space.xs },
  historyRow: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, minHeight: 64,
  },
  setRow: {
    flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',
    alignItems: 'center', gap: space.sm, padding: space.md,
  },
  divider: { borderTopWidth: 1, borderTopColor: color.border },
  pressed: { backgroundColor: color.raised },
});
