import type { BodyweightEntry, CompletedWorkout, Exercise, FoodEntry, Mesocycle, MuscleGroup, NutritionPhase, PostWorkoutFeedback, PreWorkoutCheckIn, ScheduledWorkout, UserSettings } from '../../core/types/index.ts';
export interface Data {
  workouts: CompletedWorkout[]; exercises: Exercise[]; muscles: MuscleGroup[]; settings: UserSettings; mesos: Mesocycle[]; scheduled: ScheduledWorkout[];
  checkins: PreWorkoutCheckIn[]; feedback: PostWorkoutFeedback[]; foods: FoodEntry[]; weights: BodyweightEntry[]; phases: NutritionPhase[];
}
export const COLORS = ['#4DAF91', '#6E9FD3', '#D2A85B', '#9B83C8', '#D47D78', '#8B9A94'];
export const f1 = (n: number | null | undefined, d = 1): string => (n === null || n === undefined ? '–' : n.toFixed(d));
export const pct = (n: number | null): string => (n === null ? '–' : `${Math.round(n * 100)}%`);
