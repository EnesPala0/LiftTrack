import { useState } from 'react';
import { AppText, Button, Feedback, Section } from '../ui/components';
import type { WorkoutRecord } from '../workouts/record';
import { usePlanning } from './PlanningProvider';
import type { Routine, SetTarget } from './model';
import { useSave } from './useSave';

function label(target: SetTarget) {
  return target.kg.toLocaleString('tr-TR') + ' kg × ' + target.reps;
}

export function Suggestions({ routines, records }: { routines: Routine[]; records: WorkoutRecord[] }) {
  const { saveRoutine, exercises } = usePlanning();
  const { save, saving, saveFailed } = useSave();
  const [hidden, setHidden] = useState<string[]>([]);
  return <>
    {routines.map(routine => {
      const recent = records.filter(r => r.routineId === routine.id).slice(0, 2);
      if (recent.length < 2) return null;
      return routine.exercises.map(exercise => exercise.targets.map((target, index) => {
        const results = recent.map(record => record.exercises.find(e => e.exerciseId === exercise.exerciseId)
          ?.sets.find(s => s.slot === index));
        if (!results.every(s => s && s.target?.kg === target.kg && s.target.reps === target.reps
          && s.kg === target.kg && s.reps > target.reps)) return null;
        const key = JSON.stringify([routine.id, exercise.exerciseId, index, target, recent.map(r => r.id)]);
        if (hidden.includes(key)) return null;
        const name = exercises.find(e => e.id === exercise.exerciseId)?.name;
        function apply(next: SetTarget) {
          void save(() => saveRoutine({ ...routine, exercises: routine.exercises.map(e =>
            e.exerciseId === exercise.exerciseId ? { ...e, targets: e.targets.map((t, i) => i === index ? next : t) } : e),
          }), () => {});
        }
        const repeat = { ...target, reps: target.reps + 1 };
        const heavier = { ...target, kg: target.kg + 2.5 };
        return <Section key={key} title={name + ' · Set ' + (index + 1)}>
          <AppText>{routine.title} · Mevcut hedef {label(target)}</AppText>
          <AppText>Son iki antrenmanda bu ağırlıkla sırasıyla {results[1]?.reps} ve {results[0]?.reps} tekrar yaptın.</AppText>
          <Button disabled={saving} label={'Tekrarı artır · ' + label(repeat)} onPress={() => apply(repeat)} />
          {target.kg > 0 && <Button disabled={saving} variant="secondary" label={'Ağırlığı artır · ' + label(heavier)} onPress={() => apply(heavier)} />}
          <Button variant="text" label="Şimdilik geç" onPress={() => setHidden(keys => [...keys, key])} />
        </Section>;
      }));
    })}
    {saveFailed && <Feedback kind="error" title="Hedef kaydedilemedi. Tekrar dene." />}
  </>;
}
