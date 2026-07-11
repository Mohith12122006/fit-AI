import { create } from 'zustand';
import { UserQuestionnaireData, FullRecommendation, PredictionData } from '../types';

interface FitAIState {
  currentStep: number;
  formData: Partial<UserQuestionnaireData>;
  prediction: PredictionData | null;
  recommendation: FullRecommendation | null;
  userId: string | null;

  setStep: (step: number) => void;
  updateFormData: (data: Partial<UserQuestionnaireData>) => void;
  setPrediction: (data: PredictionData) => void;
  setRecommendation: (data: FullRecommendation) => void;
  setUserId: (id: string) => void;
  reset: () => void;
}

export const useFitAIStore = create<FitAIState>((set) => ({
  currentStep: 0,
  formData: {
    name: '',
    age: 25,
    gender: 'male',
    height: 175,
    weight: 70,
    fitnessLevel: 'Beginner',
    physique: 'Average',
    goal: 'Muscle Gain',
    activityLevel: 'Moderately Active',
    workoutExperience: 'None',
    workoutDaysPerWeek: 3,
    workoutDuration: 60,
    gymHomePreference: 'Gym',
    availableEquipment: [],
    targetMuscleGroups: [],
    sleepDuration: 8,
    waterIntake: 3,
    dietPreference: 'Non-Veg',
    lifestyle: 'Neither',
  },
  prediction: null,
  recommendation: null,
  userId: null,

  setStep: (step) => set({ currentStep: step }),
  updateFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
  setPrediction: (data) => set({ prediction: data }),
  setRecommendation: (data) => set({ recommendation: data }),
  setUserId: (id) => set({ userId: id }),
  reset: () => set({ currentStep: 0, prediction: null, recommendation: null, userId: null }),
}));
