import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import HabitsTab from '@/components/routine/HabitsTab';
import MorningRoutineTab from '@/components/routine/MorningRoutineTab';
import NightRoutineTab from '@/components/routine/NightRoutineTab';
import SleepTab from '@/components/routine/SleepTab';
import { routineStorage } from '@/lib/routineStorage';
import { Habit, RoutineActivity, SleepLog } from '@/types/routine';

export default function Routine() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [morningRoutine, setMorningRoutine] = useState<RoutineActivity[]>([]);
  const [nightRoutine, setNightRoutine] = useState<RoutineActivity[]>([]);
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>([]);

  useEffect(() => {
    setHabits(routineStorage.getHabits());
    setMorningRoutine(routineStorage.getMorningRoutine());
    setNightRoutine(routineStorage.getNightRoutine());
    setSleepLogs(routineStorage.getSleepLogs());
    routineStorage.resetRoutinesDaily();
  }, []);

  const handleAddHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      completedDates: []
    };
    const updated = [...habits, newHabit];
    setHabits(updated);
    routineStorage.saveHabits(updated);
  };

  const handleToggleHabit = (habitId: string, date: string) => {
    const updated = habits.map(habit => {
      if (habit.id === habitId) {
        const completedDates = habit.completedDates.includes(date)
          ? habit.completedDates.filter(d => d !== date)
          : [...habit.completedDates, date];
        return { ...habit, completedDates };
      }
      return habit;
    });
    setHabits(updated);
    routineStorage.saveHabits(updated);
  };

  const handleDeleteHabit = (habitId: string) => {
    const updated = habits.filter(h => h.id !== habitId);
    setHabits(updated);
    routineStorage.saveHabits(updated);
  };

  const handleAddMorningActivity = (activityData: Omit<RoutineActivity, 'id' | 'completed'>) => {
    const newActivity: RoutineActivity = {
      ...activityData,
      id: crypto.randomUUID(),
      completed: false
    };
    const updated = [...morningRoutine, newActivity];
    setMorningRoutine(updated);
    routineStorage.saveMorningRoutine(updated);
  };

  const handleToggleMorningActivity = (activityId: string) => {
    const updated = morningRoutine.map(a =>
      a.id === activityId ? { ...a, completed: !a.completed } : a
    );
    setMorningRoutine(updated);
    routineStorage.saveMorningRoutine(updated);
  };

  const handleDeleteMorningActivity = (activityId: string) => {
    const updated = morningRoutine.filter(a => a.id !== activityId);
    setMorningRoutine(updated);
    routineStorage.saveMorningRoutine(updated);
  };

  const handleAddNightActivity = (activityData: Omit<RoutineActivity, 'id' | 'completed'>) => {
    const newActivity: RoutineActivity = {
      ...activityData,
      id: crypto.randomUUID(),
      completed: false
    };
    const updated = [...nightRoutine, newActivity];
    setNightRoutine(updated);
    routineStorage.saveNightRoutine(updated);
  };

  const handleToggleNightActivity = (activityId: string) => {
    const updated = nightRoutine.map(a =>
      a.id === activityId ? { ...a, completed: !a.completed } : a
    );
    setNightRoutine(updated);
    routineStorage.saveNightRoutine(updated);
  };

  const handleDeleteNightActivity = (activityId: string) => {
    const updated = nightRoutine.filter(a => a.id !== activityId);
    setNightRoutine(updated);
    routineStorage.saveNightRoutine(updated);
  };

  const handleAddSleepLog = (logData: Omit<SleepLog, 'date' | 'hours'>) => {
    const calculateHours = (bed: string, wake: string) => {
      const [bedHour, bedMin] = bed.split(':').map(Number);
      const [wakeHour, wakeMin] = wake.split(':').map(Number);

      let bedMinutes = bedHour * 60 + bedMin;
      let wakeMinutes = wakeHour * 60 + wakeMin;

      if (wakeMinutes < bedMinutes) {
        wakeMinutes += 24 * 60;
      }

      return (wakeMinutes - bedMinutes) / 60;
    };

    const newLog: SleepLog = {
      ...logData,
      date: new Date().toISOString().split('T')[0],
      hours: calculateHours(logData.bedTime, logData.wakeTime)
    };

    const updated = [...sleepLogs.filter(log => log.date !== newLog.date), newLog].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    setSleepLogs(updated);
    routineStorage.saveSleepLogs(updated);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-8 rounded-2xl text-white">
        <h1 className="text-3xl font-bold mb-2">Rotina & Hábitos</h1>
        <p className="text-lg opacity-90">Construa consistência diária</p>
      </div>

      <Tabs defaultValue="habits" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="habits">Hábitos</TabsTrigger>
          <TabsTrigger value="morning">Rotina Matinal</TabsTrigger>
          <TabsTrigger value="night">Rotina Noturna</TabsTrigger>
          <TabsTrigger value="sleep">Sono</TabsTrigger>
        </TabsList>

        <TabsContent value="habits" className="mt-6">
          <HabitsTab
            habits={habits}
            onAddHabit={handleAddHabit}
            onToggleHabit={handleToggleHabit}
            onDeleteHabit={handleDeleteHabit}
          />
        </TabsContent>

        <TabsContent value="morning" className="mt-6">
          <MorningRoutineTab
            activities={morningRoutine}
            onAddActivity={handleAddMorningActivity}
            onToggleActivity={handleToggleMorningActivity}
            onDeleteActivity={handleDeleteMorningActivity}
          />
        </TabsContent>

        <TabsContent value="night" className="mt-6">
          <NightRoutineTab
            activities={nightRoutine}
            onAddActivity={handleAddNightActivity}
            onToggleActivity={handleToggleNightActivity}
            onDeleteActivity={handleDeleteNightActivity}
          />
        </TabsContent>

        <TabsContent value="sleep" className="mt-6">
          <SleepTab
            sleepLogs={sleepLogs}
            onAddSleepLog={handleAddSleepLog}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
