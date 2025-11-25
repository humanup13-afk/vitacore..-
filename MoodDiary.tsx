import { useState, useEffect } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { useStore, isPremium } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const moods = [
  { value: 1, emoji: '😢', label: 'Muito mal' },
  { value: 2, emoji: '😟', label: 'Mal' },
  { value: 3, emoji: '😐', label: 'Neutro' },
  { value: 4, emoji: '🙂', label: 'Bem' },
  { value: 5, emoji: '😄', label: 'Muito bem' },
];

interface MoodEntry {
  id: string;
  mood: number;
  note: string;
  gratitude: string;
  date: string;
  created_at: string;
}

export default function MoodDiary() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const isFree = !isPremium();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const { data, error } = await supabase
      .from('mood_entries')
      .select('*')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false })
      .limit(isFree ? 7 : 100);

    if (!error && data) {
      setEntries(data);
    }
  };

  const getThisWeekEntries = () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return entries.filter(e => new Date(e.created_at) >= weekAgo);
  };

  const saveMoodEntry = async () => {
    if (!selectedMood) {
      toast.error('Selecione um humor');
      return;
    }

    if (isFree && getThisWeekEntries().length >= 3) {
      toast.error('Limite de 3 registros por semana atingido!');
      navigate('/pricing');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('mood_entries').insert({
      user_id: user?.id,
      mood: selectedMood,
      note,
      gratitude,
      date: new Date().toISOString().split('T')[0],
    });

    setLoading(false);

    if (error) {
      toast.error('Erro ao salvar entrada');
      return;
    }

    toast.success('Entrada salva com sucesso!');
    setSelectedMood(null);
    setNote('');
    setGratitude('');
    loadEntries();
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from('mood_entries').delete().eq('id', id);

    if (error) {
      toast.error('Erro ao deletar entrada');
      return;
    }

    toast.success('Entrada deletada');
    loadEntries();
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Diário de Humor
      </h2>

      {isFree && getThisWeekEntries().length >= 3 && (
        <div className="bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-400 rounded-xl p-6 text-center mb-6">
          <p className="text-lg font-bold text-purple-900 dark:text-purple-300 mb-2">
            😊 Limite: 3/3 registros esta semana
          </p>
          <p className="text-sm text-purple-700 dark:text-purple-400 mb-4">
            Premium: registros ilimitados + insights de IA
          </p>
          <button
            onClick={() => navigate('/pricing')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Upgrade Agora
          </button>
        </div>
      )}

      {isFree && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 mb-3 text-center">
          <p className="text-sm text-yellow-800 dark:text-yellow-300">
            📅 Free: Histórico limitado a 7 dias • Premium: Ilimitado
          </p>
        </div>
      )}

      <div className="flex gap-4 justify-center mb-6">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelectedMood(mood.value)}
            className={`text-6xl cursor-pointer transition-all duration-300 hover:scale-125 ${
              selectedMood === mood.value
                ? 'ring-4 ring-purple-500 rounded-full p-4 bg-purple-50 dark:bg-purple-900 scale-110'
                : ''
            }`}
            title={mood.label}
          >
            {mood.emoji}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-lg font-semibold text-slate-900 dark:text-white mb-2 block">
            Como foi seu dia?
          </label>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="O que aconteceu hoje..."
            className="min-h-32 w-full border-2 rounded-lg focus:border-purple-500 p-3"
          />
        </div>

        <div>
          <label className="text-lg font-semibold text-slate-900 dark:text-white mb-2 block mt-4">
            Gratidão
          </label>
          <Textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Pelo que você é grato hoje?"
            className="min-h-24 w-full border-2 rounded-lg focus:border-purple-500 p-3"
          />
        </div>

        <Button
          onClick={saveMoodEntry}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12 rounded-lg font-semibold mt-4"
        >
          <Check className="mr-2" size={20} />
          {loading ? 'Salvando...' : 'Salvar'}
        </Button>
      </div>

      {entries.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            Histórico
          </h3>
          <div className="space-y-2">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 flex items-center gap-3"
              >
                <span className="text-3xl">
                  {moods.find((m) => m.value === entry.mood)?.emoji}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {new Date(entry.created_at).toLocaleDateString('pt-BR')}
                  </p>
                  {entry.note && (
                    <p className="text-sm text-slate-900 dark:text-white truncate">
                      {entry.note}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
