import type { Exercise } from "./Exercise";

export interface Workout {
  id: number;
  name: string;
  type: string;
  level: string;
  totalExercises: number;
  totalSets: number;
  description?: string;
  createdAt?: string;
  exercises?: Exercise[]
}
