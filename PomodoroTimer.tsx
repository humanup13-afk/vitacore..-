import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { PomodoroConfig } from '@/types/tasks';

interface PomodoroTimerProps {
  config: PomodoroConfig;
  todaySessions: number;
  onConfigChange: (config: PomodoroConfig) => void;
  onSessionComplete: (minutes: number) => void;
}

export default function PomodoroTimer({ config, todaySessions, onConfigChange, onSessionComplete }: PomodoroTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(config.focusTime * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handlePhaseComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeRemaining]);

  const handlePhaseComplete = () => {
    setIsRunning(false);

    if (config.soundEnabled) {
      playNotificationSound();
    }

    if (phase === 'focus') {
      const newSessionCount = sessionCount + 1;
      setSessionCount(newSessionCount);
      onSessionComplete(config.focusTime);

      const breakTime = newSessionCount % 4 === 0 ? config.longBreak : config.shortBreak;
      setTimeRemaining(breakTime * 60);
      setPhase('break');
    } else {
      setTimeRemaining(config.focusTime * 60);
      setPhase('focus');
    }
  };

  const playNotificationSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTcIGWi77eefTRAMUKfj8LZjHAY4ktfzzHksBSR3x/DdkEAKFF606+uoVRQKRp/g8r5sIQUrgs/y2Ik3CBlouu3nn00QDFC==');
    audio.play().catch(() => {});
  };

  const handlePlayPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeRemaining(phase === 'focus' ? config.focusTime * 60 : config.shortBreak * 60);
  };

  const handleSkip = () => {
    handlePhaseComplete();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progress = phase === 'focus'
    ? 1 - (timeRemaining / (config.focusTime * 60))
    : 1 - (timeRemaining / (config.shortBreak * 60));

  const circumference = 2 * Math.PI * 88;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl p-6 text-white sticky top-4">
      <div className="relative w-48 h-48 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-white opacity-30"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-white transition-all duration-1000"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl font-mono font-bold">{formatTime(timeRemaining)}</span>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <span className="rounded-full px-3 py-1 bg-white/20 text-sm font-semibold">
          {phase === 'focus' ? '🍅 Foco' : '☕ Pausa'}
        </span>
      </div>

      <div className="flex gap-2 justify-center mb-4">
        <Button
          onClick={handlePlayPause}
          size="lg"
          className="rounded-full w-12 h-12 bg-white text-red-500 shadow-lg hover:bg-white/90 p-0"
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
        </Button>
        <Button
          onClick={handleSkip}
          size="icon"
          className="rounded-full w-10 h-10 bg-white/20 hover:bg-white/30"
        >
          <SkipForward size={18} />
        </Button>
        <Button
          onClick={handleReset}
          size="icon"
          className="rounded-full w-10 h-10 bg-white/20 hover:bg-white/30"
        >
          <RotateCcw size={18} />
        </Button>
      </div>

      <Accordion type="single" collapsible className="mb-4">
        <AccordionItem value="config" className="border-white/20">
          <AccordionTrigger className="text-white hover:no-underline">
            Configurar
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            <div>
              <label className="text-sm text-white/80 block mb-1">Foco (minutos)</label>
              <Input
                type="number"
                value={config.focusTime}
                onChange={(e) => onConfigChange({ ...config, focusTime: parseInt(e.target.value) || 25 })}
                className="bg-white/10 border-white/20 text-white"
                min="1"
                max="60"
              />
            </div>
            <div>
              <label className="text-sm text-white/80 block mb-1">Pausa curta (minutos)</label>
              <Input
                type="number"
                value={config.shortBreak}
                onChange={(e) => onConfigChange({ ...config, shortBreak: parseInt(e.target.value) || 5 })}
                className="bg-white/10 border-white/20 text-white"
                min="1"
                max="30"
              />
            </div>
            <div>
              <label className="text-sm text-white/80 block mb-1">Pausa longa (minutos)</label>
              <Input
                type="number"
                value={config.longBreak}
                onChange={(e) => onConfigChange({ ...config, longBreak: parseInt(e.target.value) || 15 })}
                className="bg-white/10 border-white/20 text-white"
                min="1"
                max="60"
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="bg-white/20 rounded-lg p-3 text-center mb-4">
        <p className="text-sm font-semibold">🍅 {todaySessions} pomodoros hoje</p>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => onConfigChange({ ...config, soundEnabled: !config.soundEnabled })}
          className="flex items-center gap-2 text-sm"
        >
          {config.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>Som</span>
        </button>
        <Switch
          checked={config.soundEnabled}
          onCheckedChange={(checked) => onConfigChange({ ...config, soundEnabled: checked })}
        />
      </div>
    </div>
  );
}
