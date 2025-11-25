import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Lock } from 'lucide-react';
import { useStore, isPremium } from '@/store/useStore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const durations = [5, 10, 15, 20];

export default function MeditationTimer() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const isFree = !isPremium();
  const [selectedDuration, setSelectedDuration] = useState(5);
  const [timeLeft, setTimeLeft] = useState(selectedDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadCompletedSessions();
  }, []);

  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(selectedDuration * 60);
    }
  }, [selectedDuration]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      handleComplete();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const loadCompletedSessions = async () => {
    const { data, error } = await supabase
      .from('meditation_sessions')
      .select('*')
      .eq('user_id', user?.id)
      .eq('completed', true);

    if (!error && data) {
      setCompletedSessions(data.length);
    }
  };

  const handleComplete = async () => {
    setIsRunning(false);
    toast.success('Sessão de meditação completa! 🧘');

    await supabase.from('meditation_sessions').insert({
      user_id: user?.id,
      duration: selectedDuration,
      completed: true,
    });

    loadCompletedSessions();
    setTimeLeft(selectedDuration * 60);
  };

  const handlePlayPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(selectedDuration * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((selectedDuration * 60 - timeLeft) / (selectedDuration * 60)) * 283;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Meditação
      </h2>

      {isFree && (
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4 border-l-4 border-blue-500">
          <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
            ⏱️ Plano Free: Limitado a 5 minutos
          </p>
          <p className="text-xs text-blue-700 dark:text-blue-400">
            Premium: sessões de 10, 15, 20, 30 min + sons personalizados
          </p>
        </div>
      )}

      <div className="flex gap-2 justify-center mb-6">
        {durations.map((duration) => (
          <button
            key={duration}
            onClick={() => {
              if (isFree && duration > 5) {
                toast.error('Sessões longas disponíveis apenas no Premium');
                navigate('/pricing');
                return;
              }
              if (!isRunning) {
                setSelectedDuration(duration);
              }
            }}
            disabled={isRunning || (isFree && duration > 5)}
            className={`rounded-full px-6 py-2 border-2 cursor-pointer transition-all duration-300 font-semibold relative ${
              selectedDuration === duration
                ? 'bg-purple-600 text-white border-purple-600'
                : 'border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-purple-400'
            } ${isRunning || (isFree && duration > 5) ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            {duration}min
            {isFree && duration > 5 && (
              <Lock className="absolute -top-1 -right-1 w-4 h-4 text-amber-600" />
            )}
          </button>
        ))}
      </div>

      <div className="flex justify-center mb-6">
        <div className="relative w-64 h-64">
          <svg className="transform -rotate-90 w-64 h-64">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <circle
              cx="128"
              cy="128"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-slate-200 dark:text-slate-700"
            />
            <circle
              cx="128"
              cy="128"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
              strokeDasharray="283"
              strokeDashoffset={283 - progress}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-4xl font-bold text-slate-900 dark:text-white">
                {timeLeft === selectedDuration * 60 && !isRunning
                  ? 'Pronto'
                  : timeLeft === 0
                  ? 'Completo!'
                  : `${minutes.toString().padStart(2, '0')}:${seconds
                      .toString()
                      .padStart(2, '0')}`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center mt-6">
        <button
          onClick={handlePlayPause}
          className="rounded-full w-14 h-14 bg-purple-600 text-white shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
        >
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button
          onClick={handleReset}
          className="rounded-full w-14 h-14 bg-purple-600 text-white shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
        >
          <RotateCcw size={24} />
        </button>
      </div>

      <div className="flex justify-center mt-4">
        <div className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full px-4 py-2 font-semibold">
          🧘 {completedSessions} sessões completadas
        </div>
      </div>
    </div>
  );
}
