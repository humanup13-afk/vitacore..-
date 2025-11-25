import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Goal, GoalCategory, Milestone } from '@/types/goals';

interface GoalWizardModalProps {
  isOpen: boolean;
  goal: Goal | null;
  onClose: () => void;
  onSave: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
}

const CATEGORIES = [
  { value: 'career', label: 'Carreira', emoji: '💼' },
  { value: 'health', label: 'Saúde', emoji: '🏥' },
  { value: 'finance', label: 'Finanças', emoji: '💰' },
  { value: 'relationships', label: 'Relacionamentos', emoji: '❤️' },
  { value: 'personal', label: 'Pessoal', emoji: '📚' },
];

export default function GoalWizardModal({ isOpen, goal, onClose, onSave }: GoalWizardModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'personal' as GoalCategory,
    deadline: '',
    smart: {
      specific: '',
      measurable: '',
      achievable: '',
      relevant: '',
      timeBound: '',
    },
    milestones: [] as Milestone[],
  });
  const [newMilestone, setNewMilestone] = useState('');

  useEffect(() => {
    if (goal) {
      setFormData({
        title: goal.title,
        description: goal.description,
        category: goal.category,
        deadline: goal.deadline,
        smart: goal.smart,
        milestones: goal.milestones,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'personal',
        deadline: '',
        smart: {
          specific: '',
          measurable: '',
          achievable: '',
          relevant: '',
          timeBound: '',
        },
        milestones: [],
      });
    }
    setStep(1);
  }, [goal, isOpen]);

  const handleAddMilestone = () => {
    if (newMilestone.trim()) {
      const milestone: Milestone = {
        id: crypto.randomUUID(),
        title: newMilestone.trim(),
        completed: false,
        order: formData.milestones.length,
      };
      setFormData({
        ...formData,
        milestones: [...formData.milestones, milestone],
      });
      setNewMilestone('');
    }
  };

  const handleRemoveMilestone = (id: string) => {
    setFormData({
      ...formData,
      milestones: formData.milestones.filter(m => m.id !== id),
    });
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const quarter = (() => {
      const deadlineMonth = new Date(formData.deadline).getMonth();
      if (deadlineMonth < 3) return 'Q1';
      if (deadlineMonth < 6) return 'Q2';
      if (deadlineMonth < 9) return 'Q3';
      return 'Q4';
    })();

    onSave({
      ...formData,
      progress: 0,
      status: 'in_progress',
      quarter,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {goal ? 'Editar Meta' : 'Nova Meta'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  s < step
                    ? 'bg-green-600 text-white'
                    : s === step
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    s < step ? 'bg-green-600' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {step === 1 && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Título da Meta</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Correr minha primeira maratona"
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Categoria</label>
                <Select
                  value={formData.category}
                  onValueChange={(value: GoalCategory) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <span className="flex items-center gap-2">
                          <span>{cat.emoji}</span>
                          {cat.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Descrição</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva sua meta em detalhes"
                  className="min-h-24"
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Específica
                  <span className="text-xs text-slate-500 ml-2">(O que exatamente você quer alcançar?)</span>
                </label>
                <Textarea
                  value={formData.smart.specific}
                  onChange={(e) => setFormData({ ...formData, smart: { ...formData.smart, specific: e.target.value } })}
                  className="min-h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Mensurável
                  <span className="text-xs text-slate-500 ml-2">(Como você vai medir o progresso?)</span>
                </label>
                <Input
                  value={formData.smart.measurable}
                  onChange={(e) => setFormData({ ...formData, smart: { ...formData.smart, measurable: e.target.value } })}
                  placeholder="Ex: Completar 42km em menos de 4 horas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Atingível
                  <span className="text-xs text-slate-500 ml-2">(É realista com seus recursos?)</span>
                </label>
                <Textarea
                  value={formData.smart.achievable}
                  onChange={(e) => setFormData({ ...formData, smart: { ...formData.smart, achievable: e.target.value } })}
                  className="min-h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Relevante
                  <span className="text-xs text-slate-500 ml-2">(Por que isso é importante?)</span>
                </label>
                <Textarea
                  value={formData.smart.relevant}
                  onChange={(e) => setFormData({ ...formData, smart: { ...formData.smart, relevant: e.target.value } })}
                  className="min-h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Prazo Final</label>
                <Input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value, smart: { ...formData.smart, timeBound: e.target.value } })}
                />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Marcos (Milestones)</label>
                <div className="flex gap-2 mb-4">
                  <Input
                    value={newMilestone}
                    onChange={(e) => setNewMilestone(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddMilestone()}
                    placeholder="Adicione um marco"
                  />
                  <Button onClick={handleAddMilestone} type="button">
                    <Plus size={18} />
                  </Button>
                </div>

                <div className="space-y-2">
                  {formData.milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center gap-2 bg-slate-50 dark:bg-slate-700 rounded-lg p-3"
                    >
                      <span className="flex-1 text-sm">{milestone.title}</span>
                      <button
                        onClick={() => handleRemoveMilestone(milestone.id)}
                        className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 p-1 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex justify-between mt-8">
          {step > 1 && (
            <Button onClick={handleBack} variant="outline">
              <ChevronLeft className="mr-2" size={18} />
              Voltar
            </Button>
          )}
          <div className="flex-1" />
          {step < 3 ? (
            <Button onClick={handleNext} className="bg-violet-600 hover:bg-violet-700">
              Próximo
              <ChevronRight className="ml-2" size={18} />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-violet-600 hover:bg-violet-700">
              {goal ? 'Salvar' : 'Criar Meta'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
