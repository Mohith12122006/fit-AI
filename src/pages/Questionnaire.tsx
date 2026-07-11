import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFitAIStore } from '../store/useUserStore';
import { api } from '../utils/api';
import { UserQuestionnaireData } from '../types';

const steps = [
  { id: 'basics', title: 'Basic Info' },
  { id: 'physique', title: 'Physique' },
  { id: 'goals', title: 'Goals' },
  { id: 'workout', title: 'Workout' },
  { id: 'health', title: 'Health & Diet' },
];

const Questionnaire = ({ onComplete }: { onComplete: () => void }) => {
  const { currentStep, setStep, formData, updateFormData, setPrediction, setRecommendation } = useFitAIStore();

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setStep(currentStep + 1);
    } else {
      // Final step logic: Call API to get predictions and recommendations
      try {
        const prediction = await api.predict(formData as UserQuestionnaireData);
        setPrediction(prediction);
        const recommendation = await api.recommend(formData as UserQuestionnaireData);
        setRecommendation(recommendation);
        onComplete();
      } catch (err) {
        console.error('Failed to generate plan', err);
        alert('Something went wrong while generating your plan.');
      }
    }
  };

  const handlePrev = () => setStep(currentStep - 1);

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <input
                type="text"
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.name}
                onChange={(e) => updateFormData({ name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
                <input
                  type="number"
                  className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                  value={formData.age}
                  onChange={(e) => updateFormData({ age: parseInt(e.target.value) })}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
                <select
                  className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                  value={formData.gender}
                  onChange={(e) => updateFormData({ gender: e.target.value })}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Height (cm)</label>
              <input
                type="number"
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.height}
                onChange={(e) => updateFormData({ height: parseFloat(e.target.value) })}
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Weight (kg)</label>
              <input
                type="number"
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.weight}
                onChange={(e) => updateFormData({ weight: parseFloat(e.target.value) })}
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Physique</label>
              <select
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.physique}
                onChange={(e) => updateFormData({ physique: e.target.value })}
              >
                <option value="Skinny">Skinny</option>
                <option value="Lean">Lean</option>
                <option value="Average">Average</option>
                <option value="Athletic">Athletic</option>
                <option value="Overweight">Overweight</option>
                <option value="Obese">Obese</option>
              </select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Goal</label>
              <select
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.goal}
                onChange={(e) => updateFormData({ goal: e.target.value })}
              >
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Fat Loss">Fat Loss</option>
                <option value="Strength">Strength</option>
                <option value="Endurance">Endurance</option>
                <option value="General Fitness">General Fitness</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fitness Level</label>
              <select
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.fitnessLevel}
                onChange={(e) => updateFormData({ fitnessLevel: e.target.value })}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Workout Days/Week</label>
              <input
                type="number"
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.workoutDaysPerWeek}
                onChange={(e) => updateFormData({ workoutDaysPerWeek: parseInt(e.target.value) })}
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Equipment</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {['Dumbbell', 'Barbell', 'Cable', 'Machine', 'Bodyweight'].map(eq => (
                  <label key={eq} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.availableEquipment?.includes(eq)}
                      onChange={(e) => {
                        const current = formData.availableEquipment || [];
                        const updated = e.target.checked
                          ? [...current, eq]
                          : current.filter(i => i !== eq);
                        updateFormData({ availableEquipment: updated });
                      }}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{eq}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Diet Preference</label>
              <select
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.dietPreference}
                onChange={(e) => updateFormData({ dietPreference: e.target.value })}
              >
                <option value="Veg">Veg</option>
                <option value="Vegan">Vegan</option>
                <option value="Egg">Egg</option>
                <option value="Non-Veg">Non-Veg</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Activity Level</label>
              <select
                className="mt-1 p-2 rounded border bg-white dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-700"
                value={formData.activityLevel}
                onChange={(e) => updateFormData({ activityLevel: e.target.value })}
              >
                <option value="Sedentary">Sedentary</option>
                <option value="Lightly Active">Lightly Active</option>
                <option value="Moderately Active">Moderately Active</option>
                <option value="Very Active">Very Active</option>
                <option value="Extra Active">Extra Active</option>
              </select>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-primary-600">{steps[currentStep].title}</span>
          <span className="text-xs text-gray-500">{currentStep + 1} / {steps.length}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
          <motion.div
            className="bg-primary-500 h-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-between">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 transition-colors"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="px-6 py-2 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
        >
          {currentStep === steps.length - 1 ? 'Generate Plan' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Questionnaire;
