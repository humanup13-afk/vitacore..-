import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';

type Phase = 'inhale' | 'hold' | 'exhale';

export default function BreathingExercise() {
  const user = useStore((state) => state.user);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [timer, setTimer] = useState(4);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const phaseConfig = {
    inhale: { duration: 4, next: 'hold' as Phase, text: 'Inspire', color: 'from-blue-400 to-cyan-400' },
    hold: { duration: 7, next: 'exhale' as Phase, text: 'Segure', color: 'from-purple-400 to-purple-500' },
    exhale: { duration: 8, next: 'inhale' as Phase, text: 'Expire', color: 'from-pink-400 to-rose-400' },
  };

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            const nextPhase = phaseConfig[phase].next;
            setPhase(nextPhase);
            if (nextPhase === 'inhale') {
              setCycles((c) => c + 1);
            }
            return phaseConfig[nextPhase].duration;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, phase]);

  const handleToggle = async () => {
    if (!isActive) {
      setIsActive(true);
      setPhase('inhale');
      setTimer(4);
    } else {
      setIsActive(false);
      if (cycles > 0) {
        await supabase.from('breathing_sessions').insert({
          user_id: user?.id,
          cycles,
        });
      }
      setCycles(0);
      setPhase('inhale');
      setTimer(4);
    }
  };

  const scale = phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 1;

  return (
    <div className={`bg-gradient-to-br ${phaseConfig[phase].color} p-6 rounded-xl text-white transition-all duration-1000`}>
      <h2 className="text-2xl font-bold mb-6 text-center">Respiração 4-7-8</h2>

      <div className="flex justify-center mb-6">
        <div
          className="w-48 h-48 rounded-full bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center transition-all duration-1000"
          style={{ transform: `scale(${scale})` }}
        >
          <div className="text-center">
            <p className="text-3xl font-bold mb-2">{timer}s</p>
            <p className="text-lg font-semibold">{phaseConfig[phase].text}</p>
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <p className="text-2xl font-bold">
          {phaseConfig[phase].text} ({phaseConfig[phase].duration}s)
        </p>
        {cycles > 0 && (
          <p className="text-lg mt-2 opacity-90">Ciclos completados: {cycles}</p>
        )}
      </div>

      <Button
        onClick={handleToggle}
        className="w-full bg-white text-purple-600 hover:bg-opacity-90 h-12 rounded-lg font-semibold"
      >
        {isActive ? 'Pausar' : 'Iniciar Exercício'}
      </Button>

      <div className="mt-4 text-sm opacity-90 text-center">
        <p>Técnica 4-7-8 para relaxamento profundo</p>
      </div>
    </div>
  );
}
