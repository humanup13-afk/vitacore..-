import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const setUserPlan = useStore((state) => state.setUserPlan);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const pendingPlan = localStorage.getItem('pendingPlan');

    if (pendingPlan && (pendingPlan === 'premium' || pendingPlan === 'pro')) {
      const expiryDate = pendingPlan === 'pro'
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      setUserPlan(pendingPlan as 'premium' | 'pro', expiryDate);

      localStorage.removeItem('pendingPlan');
      localStorage.removeItem('checkoutTimestamp');
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate, setUserPlan]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl p-8 text-center shadow-2xl animate-[scale_0.5s_ease-out]">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <Check className="text-green-600" size={48} strokeWidth={3} />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Pagamento Confirmado!
        </h1>
        <p className="text-xl mb-6">🎉</p>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Seu plano foi ativado com sucesso! Agora você tem acesso a todos os recursos premium.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-4 mb-6">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Redirecionando para o dashboard em <span className="font-bold text-indigo-600">{countdown}s</span>
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white h-14 rounded-lg font-bold hover:shadow-xl hover:scale-105 transition-all"
        >
          Ir para Dashboard agora
        </button>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            Próximos passos:
          </p>
          <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
            <li>✓ Configure seus objetivos</li>
            <li>✓ Crie sua rotina personalizada</li>
            <li>✓ Explore todas as funcionalidades</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
