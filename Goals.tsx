import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AllGoalsTab from '@/components/goals/AllGoalsTab';
import QuarterlyViewTab from '@/components/goals/QuarterlyViewTab';
import WeeklyReviewTab from '@/components/goals/WeeklyReviewTab';
import GoalWizardModal from '@/components/goals/GoalWizardModal';
import { goalsStorage } from '@/lib/goalsStorage';
import { Goal, WeeklyReview } from '@/types/goals';
import { toast } from 'sonner';
import { useStore } from '@/store/useStore';
import UpgradeModal from '@/components/UpgradeModal';

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [reviews, setReviews] = useState<WeeklyReview[]>([]);
  const [showWizard, setShowWizard] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const isPremium = useStore((state) => state.isPremium);
  const MAX_FREE_GOALS = 2;

  useEffect(() => {
    const storedGoals = goalsStorage.getGoals();
    const updatedGoals = storedGoals.map(goal => ({
      ...goal,
      progress: goalsStorage.calculateProgress(goal),
    }));
    const withStatus = goalsStorage.updateGoalStatuses(updatedGoals);
    setGoals(withStatus);
    goalsStorage.saveGoals(withStatus);

    setReviews(goalsStorage.getReviews());
  }, []);

  const handleAddGoal = (goalData: Omit<Goal, 'id' | 'createdAt'>) => {
    if (!isPremium() && goals.length >= MAX_FREE_GOALS) {
      setShowWizard(false);
      setShowUpgradeModal(true);
      return;
    }

    const newGoal: Goal = {
      ...goalData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    const updated = [...goals, newGoal];
    setGoals(updated);
    goalsStorage.saveGoals(updated);
    toast.success('Meta criada com sucesso!');
  };

  const handleEditGoal = (goalData: Omit<Goal, 'id' | 'createdAt'>) => {
    if (!editingGoal) return;

    const updated = goals.map(g =>
      g.id === editingGoal.id
        ? { ...g, ...goalData, lastUpdated: new Date().toISOString() }
        : g
    );
    setGoals(updated);
    goalsStorage.saveGoals(updated);
    setEditingGoal(null);
    toast.success('Meta atualizada!');
  };

  const handleDeleteGoal = (goalId: string) => {
    const updated = goals.filter(g => g.id !== goalId);
    setGoals(updated);
    goalsStorage.saveGoals(updated);
    toast.success('Meta removida!');
  };

  const handleOpenEditModal = (goal: Goal) => {
    setEditingGoal(goal);
    setShowWizard(true);
  };

  const handleCloseWizard = () => {
    setShowWizard(false);
    setEditingGoal(null);
  };

  const handleSaveGoal = (goalData: Omit<Goal, 'id' | 'createdAt'>) => {
    if (editingGoal) {
      handleEditGoal(goalData);
    } else {
      handleAddGoal(goalData);
    }
  };

  const handleToggleMilestone = (goalId: string, milestoneId: string) => {
    const updated = goals.map(goal => {
      if (goal.id === goalId) {
        const milestones = goal.milestones.map(m =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const progress = goalsStorage.calculateProgress({ ...goal, milestones });
        return {
          ...goal,
          milestones,
          progress,
          lastUpdated: new Date().toISOString(),
        };
      }
      return goal;
    });

    setGoals(updated);
    goalsStorage.saveGoals(updated);
  };

  const handleSaveReview = (reviewData: Omit<WeeklyReview, 'id' | 'date'>) => {
    const newReview: WeeklyReview = {
      ...reviewData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    const updated = [...reviews, newReview];
    setReviews(updated);
    goalsStorage.saveReviews(updated);
    toast.success('Revisão salva com sucesso!');
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-8 rounded-2xl text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Metas & Planejamento</h1>
            <p className="text-lg opacity-90">Alcance seus objetivos</p>
          </div>
          {!isPremium() && (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-sm opacity-90">Metas</p>
              <p className="text-2xl font-bold">{goals.length} / {MAX_FREE_GOALS}</p>
            </div>
          )}
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">Todas Metas</TabsTrigger>
          <TabsTrigger value="quarterly">Visão Trimestral</TabsTrigger>
          <TabsTrigger value="review">Revisão Semanal</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <AllGoalsTab
            goals={goals}
            onEditGoal={handleOpenEditModal}
            onDeleteGoal={handleDeleteGoal}
            onToggleMilestone={handleToggleMilestone}
          />
        </TabsContent>

        <TabsContent value="quarterly" className="mt-6">
          <QuarterlyViewTab goals={goals} />
        </TabsContent>

        <TabsContent value="review" className="mt-6">
          <WeeklyReviewTab
            reviews={reviews}
            onSaveReview={handleSaveReview}
          />
        </TabsContent>
      </Tabs>

      <button
        onClick={() => {
          if (!isPremium() && goals.length >= MAX_FREE_GOALS) {
            setShowUpgradeModal(true);
          } else {
            setShowWizard(true);
          }
        }}
        className="fixed bottom-8 right-8 rounded-full w-16 h-16 bg-violet-600 text-white shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        <Plus size={32} />
        {!isPremium() && goals.length >= MAX_FREE_GOALS && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-xs font-bold text-slate-900">
            !
          </div>
        )}
      </button>

      <GoalWizardModal
        isOpen={showWizard}
        goal={editingGoal}
        onClose={handleCloseWizard}
        onSave={handleSaveGoal}
      />

      <UpgradeModal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        feature="goals"
      />
    </div>
  );
}
