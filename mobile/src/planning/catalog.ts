import type { Exercise } from './model';

export const catalog: Exercise[] = [
  { id: 'bench-press', name: 'Barbell Bench Press', group: 'Göğüs', equipment: 'Bar', aliases: ['Barla göğüs presi'] },
  { id: 'incline-press', name: 'Incline Dumbbell Press', group: 'Göğüs', equipment: 'Dambıl', aliases: ['Eğimli dambıl presi'] },
  { id: 'push-up', name: 'Push-Up', group: 'Göğüs', equipment: 'Vücut ağırlığı', aliases: ['Şınav'] },
  { id: 'barbell-row', name: 'Barbell Row', group: 'Sırt', equipment: 'Bar', aliases: ['Barla öne eğilerek çekiş'] },
  { id: 'lat-pulldown', name: 'Lat Pulldown', group: 'Sırt', equipment: 'Kablo', aliases: ['Geniş tutuş üstten çekiş'] },
  { id: 'back-squat', name: 'Barbell Back Squat', group: 'Bacak', equipment: 'Bar', aliases: ['Barla squat'] },
  { id: 'leg-press', name: 'Leg Press', group: 'Bacak', equipment: 'Makine', aliases: ['Bacak presi'] },
  { id: 'lateral-raise', name: 'Dumbbell Lateral Raise', group: 'Omuz', equipment: 'Dambıl', aliases: ['Dambılla yana açış'] },
  { id: 'shoulder-press', name: 'Dumbbell Shoulder Press', group: 'Omuz', equipment: 'Dambıl', aliases: ['Dambılla omuz presi'] },
  { id: 'biceps-curl', name: 'Dumbbell Biceps Curl', group: 'Kol', equipment: 'Dambıl', aliases: ['Dambılla biseps kıvırma'] },
  { id: 'crunch', name: 'Crunch', group: 'Karın', equipment: 'Vücut ağırlığı', aliases: ['Mekik'] },
];
