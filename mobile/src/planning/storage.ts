import { validRecord } from '../workouts/record';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { equipmentOptions, muscleGroups, weekdays, type Exercise, type PlanningData, type Routine } from './model';

const storageKey = 'lifttrack:planning:v1';

function validExercise(exercise: Exercise) {
  return exercise && typeof exercise.id === 'string' && typeof exercise.name === 'string'
    && muscleGroups.includes(exercise.group) && equipmentOptions.includes(exercise.equipment)
    && (exercise.notes === undefined || typeof exercise.notes === 'string')
    && (exercise.aliases === undefined || (Array.isArray(exercise.aliases)
      && exercise.aliases.every((alias) => typeof alias === 'string')));
}

function validRoutine(routine: Routine) {
  return routine && typeof routine.id === 'string' && typeof routine.title === 'string'
    && (routine.day === undefined || weekdays.includes(routine.day))
    && Array.isArray(routine.exercises) && routine.exercises.length > 0
    && routine.exercises.every((exercise) => (
      exercise && typeof exercise.exerciseId === 'string'
      && Array.isArray(exercise.targets) && exercise.targets.length > 0
      && exercise.targets.every((target) => (
        target && Number.isFinite(target.kg) && target.kg >= 0
        && Number.isSafeInteger(target.reps) && target.reps > 0
      ))
    ));
}

export async function loadPlanning(): Promise<PlanningData> {
  const raw = await AsyncStorage.getItem(storageKey);
  if (raw === null) return { routines: [], customExercises: [] };

  const data: PlanningData | null = JSON.parse(raw);
  if (!data || !Array.isArray(data.routines) || !Array.isArray(data.customExercises)
    || (data.records !== undefined && (!Array.isArray(data.records) || !data.records.every(validRecord)))
    || !data.routines.every(validRoutine) || !data.customExercises.every(validExercise)) {
    throw new Error('Invalid planning data');
  }

  return data;
}

export function savePlanning(data: PlanningData) {
  return AsyncStorage.setItem(storageKey, JSON.stringify(data));
}
