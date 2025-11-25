import { X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function AdBanner() {
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();

  if (dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl animate-slideUp">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Sparkles className="w-6 h-6 animate-pulse hidden sm:block" />
          <div>
            <p className="font-bold text-sm sm:text-base">
              Remova anúncios e desbloqueie tudo!
            </p>
            <p className="text-xs opacity-90 hidden sm:block">
              Premium por apenas R$ 19,90/mês
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => navigate('/pricing')}
            className="bg-white text-indigo-600 hover:bg-slate-100 font-bold hover:scale-105 transition-transform"
          >
            Upgrade Agora
          </Button>
          <button
            onClick={() => setDismissed(true)}
            className="p-1 hover:bg-white/20 rounded transition-colors"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
