import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, Plus, MoreVertical, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Habit } from '@/types/routine';
import { useStore } from '@/store/useStore';
import UpgradeModal from '@/components/UpgradeModal';

interface HabitsTabProps {
  habits: Habit[];
  onAddHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => void;
  onToggleHabit: (habitId: string, date: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HABIT_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6'
];

export default function HabitsTab({ habits, onAddHabit, onToggleHabit, onDeleteHabit }: HabitsTabProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedHabit, setSelectedHabit] = useState<string | null>(null);
  const [showNewHabitModal, setShowNewHabitModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [newHabit, setNewHabit] = useState({
    name: '',
    emoji: '✨',
    frequency: 'daily' as 'daily' | 'weekly',
    weekDays: [] as number[],
    color: HABIT_COLORS[0]
  });

  const isPremium = useStore((state) => state.isPremium);
  const MAX_FREE_HABITS = 3;

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    return { daysInMonth, startDayOfWeek, year, month };
  };

  const { daysInMonth, startDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const formatDate = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const isFuture = (day: number) => {
    const date = new Date(year, month, day);
    return date > new Date();
  };

  const isCompleted = (habitId: string, day: number) => {
    const habit = habits.find(h => h.id === habitId);
    return habit?.completedDates.includes(formatDate(day)) || false;
  };

  const calculateStreak = (habit: Habit) => {
    const sorted = [...habit.completedDates].sort().reverse();
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < sorted.length; i++) {
      const date = new Date(sorted[i]);
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);

      if (date.toDateString() === expectedDate.toDateString()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
  };

  const handleAddHabit = () => {
    if (!isPremium() && habits.length >= MAX_FREE_HABITS) {
      setShowNewHabitModal(false);
      setShowUpgradeModal(true);
      return;
    }

    if (newHabit.name.trim()) {
      onAddHabit(newHabit);
      setNewHabit({
        name: '',
        emoji: '✨',
        frequency: 'daily',
        weekDays: [],
        color: HABIT_COLORS[0]
      });
      setShowNewHabitModal(false);
    }
  };

  const handleNewHabitClick = () => {
    if (!isPremium() && habits.length >= MAX_FREE_HABITS) {
      setShowUpgradeModal(true);
      return;
    }
    setShowNewHabitModal(true);
  };

  const selectedHabitData = habits.find(h => h.id === selectedHabit);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Select value={selectedHabit || ''} onValueChange={setSelectedHabit}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Selecione um hábito" />
            </SelectTrigger>
            <SelectContent>
              {habits.map(habit => (
                <SelectItem key={habit.id} value={habit.id}>
                  <span className="flex items-center gap-2">
                    <span>{habit.emoji}</span>
                    <span>{habit.name}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!isPremium() && (
            <span className="text-sm text-slate-500">
              {habits.length} / {MAX_FREE_HABITS}
            </span>
          )}
        </div>

        <Button
          onClick={handleNewHabitClick}
          variant="outline"
          className="border-2 border-dashed border-amber-500 text-amber-600 hover:bg-amber-50"
        >
          <Plus className="mr-2" size={16} />
          Novo Hábito
        </Button>
      </div>

      {selectedHabitData && (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handlePrevMonth}
              className="rounded-full w-10 h-10 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h3 className="text-2xl font-bold">
              {currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
            </h3>
            <button
              onClick={handleNextMonth}
              className="rounded-full w-10 h-10 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
              <div
                key={day}
                className="bg-amber-50 dark:bg-amber-900 text-center py-2 text-sm font-semibold rounded-t"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: startDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const completed = isCompleted(selectedHabitData.id, day);
              const todayClass = isToday(day) ? 'ring-2 ring-amber-500' : '';
              const futureClass = isFuture(day) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-900/30';

              return (
                <button
                  key={day}
                  onClick={() => !isFuture(day) && onToggleHabit(selectedHabitData.id, formatDate(day))}
                  disabled={isFuture(day)}
                  className={`aspect-square border border-slate-200 dark:border-slate-700 rounded relative transition-all ${todayClass} ${futureClass} ${
                    completed ? 'bg-green-100 dark:bg-green-900' : 'bg-white dark:bg-slate-800'
                  }`}
                >
                  <span className="absolute top-1 left-1 text-xs text-slate-500">
                    {day}
                  </span>
                  {completed && (
                    <Check className="absolute inset-0 m-auto text-green-600 dark:text-green-400" size={20} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-6 mt-6">
            {habits.map(habit => {
              const streak = calculateStreak(habit);
              return (
                <div key={habit.id} className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: habit.color }}
                  />
                  <span className="text-lg">{habit.emoji}</span>
                  <span className="font-medium">{habit.name}</span>
                  {streak > 0 && (
                    <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 text-sm font-bold">
                      <Flame size={14} />
                      {streak} dias
                    </div>
                  )}
                  <button
                    onClick={() => onDeleteHabit(habit.id)}
                    className="text-slate-400 hover:text-red-500"
                  >
                    <MoreVertical size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Dialog open={showNewHabitModal} onOpenChange={setShowNewHabitModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo Hábito</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome do Hábito</label>
              <Input
                value={newHabit.name}
                onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                placeholder="Ex: Exercício físico"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Emoji</label>
              <Input
                value={newHabit.emoji}
                onChange={(e) => setNewHabit({ ...newHabit, emoji: e.target.value })}
                placeholder="✨"
                maxLength={2}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Cor</label>
              <div className="flex gap-2">
                {HABIT_COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => setNewHabit({ ...newHabit, color })}
                    className={`w-8 h-8 rounded-full transition-transform ${
                      newHabit.color === color ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <Button onClick={handleAddHabit} className="w-full">
              Criar Hábito
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <UpgradeModal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        feature="Hábitos ilimitados"
      />
    </div>
  );
}
