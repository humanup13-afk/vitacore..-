import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function ChallengeSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const pendingChallenge = localStorage.getItem('pendingChallenge');

    if (pendingChallenge) {
      const challenge = JSON.parse(pendingChallenge);

      localStorage.setItem(
        'activeChallenge',
        JSON.stringify({
          ...challenge,
          startDate: new Date().toISOString(),
          daysCompleted: 0,
          paid: true,
        })
      );

      localStorage.removeItem('pendingChallenge');
    }

    const timer = setTimeout(() => {
      navigate('/challenges');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-600 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-2xl animate-[fadeIn_0.5s_ease-out]">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <CheckCircle className="w-12 h-12 text-green-600" strokeWidth={3} />
        </div>

        <h1 className="text-3xl font-bold mb-2">Desafio Ativado! 🎉</h1>
        <p className="text-slate-600 mb-6">Seu desafio de 21 dias começa agora!</p>

        <div className="bg-amber-50 rounded-lg p-4 mb-6 border-2 border-amber-200">
          <p className="text-sm font-semibold text-amber-900 mb-2">📅 Lembre-se:</p>
          <p className="text-sm text-amber-800">
            Complete suas atividades diárias pelos próximos 21 dias e ganhe seu badge exclusivo!
          </p>
        </div>

        <div className="flex gap-2 mb-4">
          <div className="flex-1 bg-green-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-green-600">21</div>
            <div className="text-xs text-green-700">Dias</div>
          </div>
          <div className="flex-1 bg-purple-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-purple-600">🏆</div>
            <div className="text-xs text-purple-700">Badge</div>
          </div>
          <div className="flex-1 bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">📜</div>
            <div className="text-xs text-blue-700">Certificado</div>
          </div>
        </div>

        <button
          onClick={() => navigate('/challenges')}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white h-12 rounded-lg font-bold hover:scale-105 transition shadow-lg"
        >
          Ver Meu Desafio
        </button>

        <p className="text-xs text-slate-500 mt-4">Redirecionando automaticamente em 4 segundos...</p>
      </div>
    </div>
  );
}
