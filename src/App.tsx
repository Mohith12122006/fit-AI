import React, { useState } from 'react';
import { useFitAIStore } from './store/useUserStore';
import Questionnaire from './pages/Questionnaire';
import Dashboard from './pages/Dashboard';

function App() {
  const { recommendation } = useFitAIStore();
  const [isLoading, setIsLoading] = useState(false);

  if (recommendation) {
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center p-4">
      <Questionnaire onComplete={() => {}} />
    </div>
  );
}

export default App;
