import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '@/store/useStore';

interface MoodData {
  date: string;
  mood: number;
}

export default function MoodChart() {
  const user = useStore((state) => state.user);
  const [chartData, setChartData] = useState<MoodData[]>([]);

  useEffect(() => {
    loadChartData();
  }, []);

  const loadChartData = async () => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data, error } = await supabase
      .from('mood_entries')
      .select('date, mood')
      .eq('user_id', user?.id)
      .gte('date', thirtyDaysAgo.toISOString().split('T')[0])
      .order('date', { ascending: true });

    if (!error && data) {
      const formattedData = data.map((entry) => ({
        date: new Date(entry.date).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
        }),
        mood: entry.mood,
      }));
      setChartData(formattedData);
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const moods = ['', '😢 Muito mal', '😟 Mal', '😐 Neutro', '🙂 Bem', '😄 Muito bem'];
      return (
        <div className="bg-purple-600 text-white p-3 rounded-lg shadow-lg">
          <p className="font-semibold">{payload[0].payload.date}</p>
          <p>{moods[payload[0].value]}</p>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          Tendência de Humor - Últimos 30 dias
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-center py-8">
          Comece a registrar seu humor para ver o gráfico de tendência
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
        Tendência de Humor - Últimos 30 dias
      </h3>
      <ResponsiveContainer width="100%" height={256}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
          <XAxis
            dataKey="date"
            stroke="#64748b"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            stroke="#64748b"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="mood"
            stroke="#9333ea"
            strokeWidth={3}
            dot={{ fill: '#9333ea', strokeWidth: 2, r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
