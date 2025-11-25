import { useState } from 'react';
import WorkoutsTab from '@/components/fitness/WorkoutsTab';
import WaterTab from '@/components/fitness/WaterTab';
import WeightTab from '@/components/fitness/WeightTab';
import WeeklyPlanTab from '@/components/fitness/WeeklyPlanTab';
import WorkoutPlansTab from '@/components/fitness/WorkoutPlansTab';

type TabType = 'workouts' | 'water' | 'weight' | 'plan' | 'plans';

export default function Fitness() {
  const [activeTab, setActiveTab] = useState<TabType>('workouts');

  const tabs = [
    { id: 'workouts' as TabType, label: 'Treinos' },
    { id: 'water' as TabType, label: 'Água' },
    { id: 'weight' as TabType, label: 'Peso' },
    { id: 'plans' as TabType, label: 'Planos Prontos' },
    { id: 'plan' as TabType, label: 'Plano Semanal' },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="w-full bg-gradient-to-r from-green-500 to-emerald-600 p-8 rounded-2xl mb-6 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Fitness & Nutrição</h1>
        <p className="text-lg opacity-90">Transforme seu corpo e energia</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="w-full">
        {activeTab === 'workouts' && <WorkoutsTab />}
        {activeTab === 'water' && <WaterTab />}
        {activeTab === 'weight' && <WeightTab />}
        {activeTab === 'plans' && <WorkoutPlansTab />}
        {activeTab === 'plan' && <WeeklyPlanTab />}
      </div>
    </div>
  );
}
