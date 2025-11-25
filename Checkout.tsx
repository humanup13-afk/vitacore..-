import { useSearchParams } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
}

const plans: Record<string, Plan> = {
  premium: {
    id: 'premium',
    name: 'Premium',
    price: 19.90,
    period: 'mês',
    features: [
      'Hábitos ilimitados',
      'Analytics avançado',
      'Coach IA personalizado',
      'Exportar PDF/Excel',
      'Sem anúncios',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 149,
    period: 'ano',
    features: [
      'Tudo do Premium',
      'Coach 1x/mês',
      'Backup em nuvem',
      'Acesso prioritário',
      'API completa',
    ],
  },
};

const checkoutLinks: Record<string, string> = {
  premium: 'https://mpago.la/1dtw4nQ',
  pro: 'https://mpago.la/2wQm9EA',
};

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('plan') || 'premium';
  const plan = plans[planId] || plans.premium;

  const handleSavePlan = () => {
    localStorage.setItem('pendingPlan', plan.id);
    localStorage.setItem('checkoutTimestamp', Date.now().toString());
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Finalizar Assinatura</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Você será redirecionado para o Mercado Pago
            </p>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6 mb-6 border-2 border-indigo-200 dark:border-indigo-800">
            <div className="flex justify-between items-center mb-3">
              <span className="font-semibold text-lg">Plano {plan.name}</span>
              <span className="text-3xl font-bold text-indigo-600">
                R$ {plan.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              {plan.period === 'ano' ? 'Pagamento anual único' : 'Cobrança mensal'}
            </p>
            {plan.id === 'pro' && (
              <div className="mb-4">
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full inline-block">
                  Economize 37% vs mensal
                </span>
              </div>
            )}
            <ul className="space-y-2">
              {plan.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
              {plan.features.length > 3 && (
                <li className="text-sm text-slate-500 ml-6">
                  +{plan.features.length - 3} benefícios
                </li>
              )}
            </ul>
          </div>

          <div className="mb-6">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 text-center">
              Formas de pagamento aceitas:
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                PIX
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                Cartão de Crédito
              </span>
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-semibold">
                Boleto
              </span>
            </div>
          </div>

          <a
            href={checkoutLinks[plan.id]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSavePlan}
            className="block w-full h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg hover:scale-105 hover:shadow-xl transition-all flex items-center justify-center gap-2 no-underline"
          >
            <span>Continuar para Pagamento</span>
            <ArrowRight size={20} />
          </a>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-500 dark:text-slate-400">
            <Shield size={16} />
            <span>Pagamento 100% seguro via Mercado Pago</span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => window.history.back()}
            className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 underline"
          >
            Voltar para planos
          </button>
        </div>
      </div>
    </div>
  );
}
