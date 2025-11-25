import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Users, Zap } from 'lucide-react';
import { toast } from 'sonner';

interface Challenge {
  id: number;
  nome: string;
  emoji: string;
  descricao: string;
  premio: string;
  preco: string;
  categoria: string;
  participantes: number;
  free: boolean;
  destaque?: boolean;
  link?: string;
}

interface ActiveChallenge {
  id: number;
  nome: string;
  emoji: string;
  categoria: string;
  startDate: string;
  daysCompleted: number;
  completedDates: string[];
  preco?: string;
  paid?: boolean;
  completed?: boolean;
}

export default function Challenges() {
  const navigate = useNavigate();
  const [activeChallenge, setActiveChallenge] = useState<ActiveChallenge | null>(null);
  const [showFullPlan, setShowFullPlan] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('activeChallenge');
    if (stored) {
      setActiveChallenge(JSON.parse(stored));
    }
  }, []);

  const desafios: Challenge[] = [
    {
      id: 1,
      nome: '21 Dias de Meditação',
      emoji: '🧘',
      descricao: 'Medite 10 minutos por dia durante 21 dias',
      premio: 'Badge Zen Master',
      preco: 'R$ 29,90',
      categoria: 'mental',
      participantes: 1247,
      free: false,
      link: 'https://mpago.la/1tDmLDj',
    },
    {
      id: 2,
      nome: '21 Dias Fitness',
      emoji: '💪',
      descricao: 'Treino diário + 2L água por 21 dias',
      premio: 'Badge Super Fit',
      preco: 'R$ 29,90',
      categoria: 'fitness',
      participantes: 2134,
      free: false,
      link: 'https://mpago.la/15bcFu3',
    },
    {
      id: 3,
      nome: '21 Dias Produtivo',
      emoji: '🚀',
      descricao: 'Complete 5 tarefas diárias por 21 dias',
      premio: 'Badge Produtividade',
      preco: 'R$ 29,90',
      categoria: 'produtividade',
      participantes: 892,
      free: false,
      link: 'https://mpago.la/1HVrQSh',
    },
    {
      id: 4,
      nome: '21 Dias Completo',
      emoji: '🏆',
      descricao: 'Combine todos: meditação + treino + tarefas',
      premio: 'Badge Lendário + Certificado',
      preco: 'R$ 49,90',
      categoria: 'completo',
      participantes: 456,
      free: false,
      destaque: true,
      link: 'https://mpago.la/1b4JubB',
    },
    {
      id: 5,
      nome: '21 Dias de Hábitos Saudáveis',
      emoji: '⭐',
      descricao: 'Transforme sua vida com hábitos simples',
      premio: 'Badge Iniciante',
      preco: 'GRÁTIS',
      categoria: 'intro',
      participantes: 5432,
      free: true,
    },
  ];

  const handleStartFreeChallenge = (desafio: Challenge) => {
    const newChallenge: ActiveChallenge = {
      id: desafio.id,
      nome: desafio.nome,
      emoji: desafio.emoji,
      categoria: desafio.categoria,
      startDate: new Date().toISOString(),
      daysCompleted: 0,
      completedDates: [],
    };
    localStorage.setItem('activeChallenge', JSON.stringify(newChallenge));
    setActiveChallenge(newChallenge);
    toast.success('✅ Desafio iniciado! 🎉');
  };

  const handlePaidChallenge = (desafio: Challenge) => {
    localStorage.setItem(
      'pendingChallenge',
      JSON.stringify({
        id: desafio.id,
        nome: desafio.nome,
        preco: desafio.preco,
      })
    );
  };

  const markDayComplete = () => {
    if (!activeChallenge) return;

    const today = new Date().toISOString().split('T')[0];
    const completedDates = activeChallenge.completedDates || [];

    if (completedDates.includes(today)) {
      toast.error('Você já marcou hoje!');
      return;
    }

    const updated: ActiveChallenge = {
      ...activeChallenge,
      completedDates: [...completedDates, today],
      daysCompleted: (activeChallenge.daysCompleted || 0) + 1,
    };

    localStorage.setItem('activeChallenge', JSON.stringify(updated));
    setActiveChallenge(updated);
    toast.success('✅ Dia marcado como completo!');

    if (updated.daysCompleted === 21) {
      toast.success('🎉 PARABÉNS! Desafio completo! Badge desbloqueado!');

      const badge = {
        id: Date.now(),
        name: `${activeChallenge.nome} Completo`,
        icon: activeChallenge.emoji,
        unlockedAt: new Date().toISOString(),
      };

      const badges = JSON.parse(localStorage.getItem('badges') || '[]');
      badges.push(badge);
      localStorage.setItem('badges', JSON.stringify(badges));

      const completed = { ...updated, completed: true };
      localStorage.setItem('activeChallenge', JSON.stringify(completed));
      setActiveChallenge(completed);
    }
  };

  const calculateStreak = () => {
    if (!activeChallenge?.completedDates) return 0;
    const dates = [...activeChallenge.completedDates].sort();
    let streak = 0;

    for (let i = dates.length - 1; i >= 0; i--) {
      const date = new Date(dates[i]);
      const expected = new Date();
      expected.setDate(expected.getDate() - (dates.length - 1 - i));

      if (date.toISOString().split('T')[0] === expected.toISOString().split('T')[0]) {
        streak++;
      } else break;
    }

    return streak;
  };

  const abandonChallenge = () => {
    if (window.confirm('Tem certeza? Seu progresso será perdido.')) {
      localStorage.removeItem('activeChallenge');
      setActiveChallenge(null);
      toast.info('Desafio abandonado');
    }
  };

  const dailyTasks: Record<string, string[]> = {
    mental: ['Medite por 10 minutos', 'Pratique respiração 4-7-8', 'Faça body scan'],
    fitness: ['Complete treino do dia', 'Beba 2L de água', 'Alongue por 10min'],
    produtividade: ['Complete 5 tarefas', 'Use técnica Pomodoro', 'Revise objetivos do dia'],
    completo: ['Medite + Treino + 5 Tarefas', 'Dia de foco total', 'Mantenha todos os hábitos'],
  };

  const roteiro21Dias: Record<number, { habito: string; dica: string; motivacao: string }> = {
    1: { habito: 'Beba 2L de água', dica: 'Comece o dia com 1 copo logo ao acordar', motivacao: 'Hidratação melhora energia e foco!' },
    2: { habito: 'Caminhe 15 minutos', dica: 'Pode ser em casa ou ao ar livre', motivacao: 'Movimento é vida!' },
    3: { habito: 'Durma 8 horas', dica: 'Desligue telas 1h antes', motivacao: 'Sono de qualidade = saúde mental' },
    4: { habito: 'Coma 1 fruta', dica: 'Escolha sua favorita', motivacao: 'Vitaminas naturais!' },
    5: { habito: 'Respire fundo 5x', dica: 'Inspire 4seg, segure 4seg, expire 4seg', motivacao: 'Reduz ansiedade instantaneamente' },
    6: { habito: 'Escreva 3 gratidões', dica: 'Coisas simples contam!', motivacao: 'Gratidão transforma perspectiva' },
    7: { habito: 'Alongue 10 minutos', dica: 'Foco em pescoço, costas e pernas', motivacao: 'Previne dores e melhora postura' },
    8: { habito: 'Beba 2L água + caminhe', dica: 'Combine hábitos anteriores', motivacao: 'Você está evoluindo!' },
    9: { habito: 'Leia 10 páginas', dica: 'Livro, artigo ou e-book', motivacao: 'Conhecimento é poder' },
    10: { habito: 'Pratique 5min meditação', dica: 'Use app VitaCore', motivacao: 'Mente calma, vida melhor' },
    11: { habito: 'Coma salada no almoço', dica: 'Vegetais crus ou cozidos', motivacao: 'Nutrição é autocuidado' },
    12: { habito: 'Organize 1 gaveta/canto', dica: 'Espaço organizado = mente organizada', motivacao: 'Pequenos passos!' },
    13: { habito: 'Exercício 20min', dica: 'Pode ser em casa', motivacao: 'Seu corpo agradece!' },
    14: { habito: 'Durma 8h + desconecte', dica: 'Sem celular 1h antes', motivacao: '2 semanas! Continue assim!' },
    15: { habito: 'Aprenda algo novo', dica: 'Vídeo, curso, tutorial', motivacao: 'Crescimento contínuo' },
    16: { habito: 'Contato social positivo', dica: 'Ligue para alguém querido', motivacao: 'Conexão é essencial' },
    17: { habito: 'Reduza açúcar hoje', dica: 'Troque por fruta', motivacao: 'Saúde começa na alimentação' },
    18: { habito: 'Planeje amanhã 10min', dica: 'Liste 3 prioridades', motivacao: 'Planejamento = produtividade' },
    19: { habito: 'Pratique positividade', dica: 'Elogie alguém sinceramente', motivacao: 'O que você dá, recebe' },
    20: { habito: 'Revise sua jornada', dica: 'Releia seus hábitos dos 19 dias', motivacao: 'Veja o quanto evoluiu!' },
    21: { habito: 'Celebre + planeje próximos', dica: 'Parabéns! Escolha próximo desafio', motivacao: '🎉 Você completou 21 dias! Orgulhe-se!' },
  };

  const getTodayTask = () => {
    if (!activeChallenge) return '';

    if (activeChallenge.categoria === 'intro') {
      const day = (activeChallenge.daysCompleted || 0) + 1;
      const task = roteiro21Dias[day];
      return task ? task.habito : 'Complete suas atividades';
    }

    const day = (activeChallenge.daysCompleted || 0) % 3;
    const tasks = dailyTasks[activeChallenge.categoria] || [];
    return tasks[day] || 'Complete suas atividades';
  };

  const getDayTask = () => {
    if (!activeChallenge || activeChallenge.categoria !== 'intro') return null;
    const day = (activeChallenge.daysCompleted || 0) + 1;
    return roteiro21Dias[day] || null;
  };

  const todayTask = getDayTask();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 p-8 rounded-2xl text-white mb-8 text-center shadow-xl">
        <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
        <h1 className="text-4xl font-bold mb-2">Desafios de 21 Dias</h1>
        <p className="text-xl opacity-90">Transforme sua vida em apenas 3 semanas</p>
      </div>

      {activeChallenge && (
        <>
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white mb-6 shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-1">{activeChallenge.nome}</h3>
                <p className="opacity-90">Dia {activeChallenge.daysCompleted || 0} de 21</p>
              </div>
              <div className="text-5xl">{activeChallenge.emoji}</div>
            </div>

            <div className="bg-white/20 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-500"
                style={{ width: `${((activeChallenge.daysCompleted || 0) / 21) * 100}%` }}
              />
            </div>

            <div className="flex justify-between text-sm mb-4">
              <span>{Math.round(((activeChallenge.daysCompleted || 0) / 21) * 100)}% completo</span>
              <span>{21 - (activeChallenge.daysCompleted || 0)} dias restantes</span>
            </div>

            <button
              onClick={markDayComplete}
              disabled={activeChallenge.daysCompleted >= 21}
              className="w-full bg-white text-green-600 h-14 rounded-lg font-bold hover:bg-slate-100 transition disabled:opacity-50 disabled:cursor-not-allowed mb-3"
            >
              {activeChallenge.daysCompleted >= 21
                ? '🏆 Desafio Concluído!'
                : '✓ Marcar Dia de Hoje'}
            </button>

            <button
              onClick={abandonChallenge}
              className="w-full h-10 border-2 border-white/30 text-white rounded-lg text-sm hover:bg-white/10 transition"
            >
              Abandonar Desafio
            </button>
          </div>

          {todayTask && activeChallenge.daysCompleted < 21 && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  {(activeChallenge.daysCompleted || 0) + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold mb-2">📋 Tarefa de Hoje:</h4>
                  <p className="text-lg font-semibold text-indigo-600 mb-2">{todayTask.habito}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">💡 {todayTask.dica}</p>
                  <p className="text-sm italic text-slate-500">✨ {todayTask.motivacao}</p>
                </div>
              </div>
            </div>
          )}

          {!todayTask && activeChallenge.daysCompleted < 21 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 mb-6">
              <h4 className="font-bold mb-3">📋 Tarefa de Hoje:</h4>
              <p className="text-lg">{getTodayTask()}</p>
            </div>
          )}

          {activeChallenge.categoria === 'intro' && (
            <>
              <button
                onClick={() => setShowFullPlan(!showFullPlan)}
                className="w-full bg-white dark:bg-slate-800 rounded-lg p-4 text-left font-semibold flex justify-between items-center hover:bg-slate-50 dark:hover:bg-slate-700 transition mb-4 shadow-sm"
              >
                <span>📅 Ver Roteiro Completo (21 dias)</span>
                <span className="text-xl">{showFullPlan ? '▼' : '▶'}</span>
              </button>

              {showFullPlan && (
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 space-y-3 mb-6 shadow-sm max-h-96 overflow-y-auto">
                  {Object.entries(roteiro21Dias).map(([day, task]) => {
                    const dayNum = parseInt(day);
                    const isCompleted = (activeChallenge.daysCompleted || 0) >= dayNum;
                    const isCurrent = (activeChallenge.daysCompleted || 0) + 1 === dayNum;

                    return (
                      <div
                        key={day}
                        className={`p-4 rounded-lg border-2 transition ${
                          isCompleted
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                            : isCurrent
                            ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500'
                            : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                              isCompleted
                                ? 'bg-green-500 text-white'
                                : isCurrent
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {isCompleted ? '✓' : dayNum}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold mb-1">{task.habito}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">💡 {task.dica}</p>
                            <p className="text-xs italic text-slate-500">✨ {task.motivacao}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center shadow-sm">
              <p className="text-3xl font-bold text-green-600">{activeChallenge.daysCompleted || 0}</p>
              <p className="text-sm text-slate-500">Dias Completos</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center shadow-sm">
              <p className="text-3xl font-bold text-orange-600">{calculateStreak()}</p>
              <p className="text-sm text-slate-500">Streak Atual</p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center shadow-sm">
              <p className="text-3xl font-bold text-violet-600">{21 - (activeChallenge.daysCompleted || 0)}</p>
              <p className="text-sm text-slate-500">Faltam</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-8 shadow-sm">
            <h4 className="font-bold mb-4">📅 Calendário de Progresso (21 Dias)</h4>
            <div className="grid grid-cols-7 gap-2">
              {[...Array(21)].map((_, i) => {
                const dayNum = i + 1;
                const completed = (activeChallenge.daysCompleted || 0) >= dayNum;
                const isToday = (activeChallenge.daysCompleted || 0) === dayNum - 1;

                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-lg flex items-center justify-center font-bold text-sm ${
                      completed
                        ? 'bg-green-500 text-white'
                        : isToday
                        ? 'bg-indigo-600 text-white animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                    }`}
                  >
                    {completed ? '✓' : dayNum}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
          <p className="text-3xl font-bold text-blue-600">10K+</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Participantes</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Zap className="w-8 h-8 mx-auto mb-2 text-green-600" />
          <p className="text-3xl font-bold text-green-600">78%</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Taxa Sucesso</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-amber-600" />
          <p className="text-3xl font-bold text-amber-600">5</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Desafios Ativos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {desafios.map((desafio) => (
          <div
            key={desafio.id}
            className={`bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all relative ${
              desafio.destaque ? 'ring-4 ring-amber-400 transform scale-105' : ''
            }`}
          >
            {desafio.destaque && (
              <span className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full font-bold animate-pulse shadow-lg">
                MAIS POPULAR
              </span>
            )}

            {!desafio.free && (
              <span className="absolute top-4 right-4 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-300 text-xs px-2 py-1 rounded-full font-semibold">
                PREMIUM
              </span>
            )}

            <div className="text-6xl mb-4 text-center">{desafio.emoji}</div>

            <h3 className="text-xl font-bold mb-2 text-center">{desafio.nome}</h3>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 text-center">
              {desafio.descricao}
            </p>

            <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">Prêmio:</span>
                <span className="text-xs font-semibold text-amber-600">{desafio.premio}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">Participantes:</span>
                <span className="text-xs font-semibold">
                  {desafio.participantes.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="text-center mb-4">
              <span className="text-3xl font-bold text-indigo-600">{desafio.preco}</span>
            </div>

            {desafio.free ? (
              <button
                onClick={() => handleStartFreeChallenge(desafio)}
                className="w-full h-12 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition"
              >
                ✓ Começar Grátis
              </button>
            ) : (
              <a
                href={desafio.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handlePaidChallenge(desafio)}
                className="block w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 text-white rounded-lg font-bold transition shadow-lg flex items-center justify-center no-underline"
              >
                🔥 Participar Agora
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mt-12 text-center text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-3">Pronto para Mais Desafios?</h2>
        <p className="text-lg mb-6 opacity-90">
          Desbloqueie desafios premium e acelere sua transformação
        </p>
        <button
          onClick={() => navigate('/pricing')}
          className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:scale-110 transition shadow-lg"
        >
          Ver Planos Premium
        </button>
      </div>
    </div>
  );
}
