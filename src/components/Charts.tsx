import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, ResponsiveContainer as RC } from 'recharts';
import { useFitAIStore } from '../store/useUserStore';

const COLORS = ['#22c55e', '#3b82f6', '#ef4444', '#f59e0b'];

export const MacroChart = () => {
  const { recommendation } = useFitAIStore();
  if (!recommendation) return null;

  const data = [
    { name: 'Protein', value: recommendation.dietPlan.macros.protein },
    { name: 'Carbs', value: recommendation.dietPlan.macros.carbs },
    { name: 'Fats', value: recommendation.dietPlan.macros.fat },
  ];

  return (
    <div className="p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-xl border border-gray-200 dark:border-gray-700 h-64">
      <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wider">Macronutrients (g)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const BmiCard = () => {
  const { prediction } = useFitAIStore();
  if (!prediction) return null;

  return (
    <div className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-xl border border-gray-200 dark:border-gray-700 text-center">
      <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Your BMI</h3>
      <div className="text-4xl font-black text-primary-600">{prediction.bmi}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{prediction.physiqueCategory}</div>
    </div>
  );
};

export const FitnessScoreCard = () => {
  const { prediction } = useFitAIStore();
  if (!prediction) return null;

  return (
    <div className="p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-xl border border-gray-200 dark:border-gray-700 text-center">
      <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Fitness Score</h3>
      <div className="text-4xl font-black text-primary-600">{prediction.fitnessScore}%</div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">AI Estimated</div>
    </div>
  );
};
