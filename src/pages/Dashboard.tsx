import React from 'react';
import { motion } from 'framer-motion';
import { useFitAIStore } from '../store/useUserStore';
import { BmiCard, FitnessScoreCard, MacroChart } from '../components/Charts';
import { Calendar, Utensils, Lightbulb } from 'lucide-react';

const Dashboard = () => {
  const { prediction, recommendation } = useFitAIStore();

  if (!prediction || !recommendation) return null;

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-black tracking-tight">Your FitAI <span className="text-primary-600">Plan</span></h1>
          <button
            onClick={() => window.open('http://localhost:8000/api/v1/export/pdf/1', '_blank')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Export PDF
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BmiCard />
          <FitnessScoreCard />
          <div className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-xl border border-gray-200 dark:border-gray-700 text-center">
            <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Daily Calories</h3>
            <div className="text-4xl font-black text-primary-600">{recommendation.dietPlan.dailyCalories}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Kcal Target</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <Calendar className="text-primary-600" />
                <h2 className="text-xl font-bold">Weekly Workout Split: {recommendation.workoutPlan.splitName}</h2>
              </div>
              <div className="space-y-4">
                {recommendation.workoutPlan.weeklySchedule.map((day, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-primary-600">{day.day}</span>
                      <span className="text-xs font-medium px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full">{day.session}</span>
                    </div>
                    <div className="space-y-2">
                      {day.exercises.map((ex, j) => (
                        <div key={j} className="flex justify-between text-sm py-1 border-b border-gray-100 dark:border-gray-800 last:border-0">
                          <span>{ex.name}</span>
                          <span className="font-mono text-gray-500">{ex.sets} x {ex.reps} | {ex.rest}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <Utensils className="text-primary-600" />
                <h2 className="text-xl font-bold">Diet Summary</h2>
              </div>
              <div className="space-y-4">
                <MacroChart />
                <div className="grid grid-cols-3 gap-2 text-center mt-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className="text-xs text-gray-500">Prot</div>
                    <div className="font-bold">{recommendation.dietPlan.macros.protein}g</div>
                  </div>
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className="text-xs text-gray-500">Carb</div>
                    <div className="font-bold">{recommendation.dietPlan.macros.carbs}g</div>
                  </div>
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className="text-xs text-gray-500">Fat</div>
                    <div className="font-bold">{recommendation.dietPlan.macros.fat}g</div>
                  </div>
                </div>
              </div>
            </div>

            <section className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-4">
                <Lightbulb className="text-primary-600" />
                <h2 className="text-xl font-bold">AI Tips</h2>
              </div>
              <ul className="space-y-3">
                {recommendation.lifestyleTips.map((tip, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
