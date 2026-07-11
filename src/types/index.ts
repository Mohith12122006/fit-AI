export interface UserQuestionnaireData {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  fitnessLevel: string;
  physique: string;
  goal: string;
  activityLevel: string;
  workoutExperience: string;
  workoutDaysPerWeek: number;
  workoutDuration: number;
  gymHomePreference: string;
  availableEquipment: string[];
  targetMuscleGroups: string[];
  sleepDuration: number;
  waterIntake: number;
  dietPreference: string;
  medicalConditions?: string;
  previousInjuries?: string;
  painAreas?: string;
  allergies?: string;
  lifestyle: string;
}

export interface PredictionData {
  bmi: number;
  bmr: number;
  tdee: number;
  physiqueCategory: string;
  fitnessScore: number;
}

export interface ExercisePlanItem {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  instructions: string;
}

export interface DayPlan {
  day: string;
  session: string;
  exercises: ExercisePlanItem[];
}

export interface WorkoutPlan {
  splitName: string;
  weeklySchedule: DayPlan[];
  warmUp: string;
  coolDown: string;
  precautions: string[];
  tips: string[];
}

export interface MealPlanItem {
  name: string;
  mealType: string;
  calories: number;
  macros: { protein: number; carbs: number; fat: number };
  ingredients: { item: string; amount: string }[];
  instructions: string;
}

export interface DietPlan {
  dailyCalories: number;
  macros: { protein: number; carbs: number; fat: number };
  meals: MealPlanItem[];
  waterIntakeGoal: number;
}

export interface FullRecommendation {
  workoutPlan: WorkoutPlan;
  dietPlan: DietPlan;
  lifestyleTips: string[];
}
