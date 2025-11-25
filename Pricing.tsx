import { Check, X, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Pricing() {

  return (
    <div className="space-y-12 pb-12">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-12 text-white text-center rounded-2xl mb-8">
        <h1 className="text-4xl font-bold mb-2">Escolha Seu Plano</h1>
        <p className="text-xl opacity-90">Invista no seu bem-estar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-slate-200 dark:border-slate-700 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Gratuito
          </h3>
          <div className="mb-6">
            <span className="text-5xl font-bold text-slate-900 dark:text-white">
              R$ 0
            </span>
            <span className="text-lg text-slate-500 dark:text-slate-400">/mês</span>
          </div>

          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.1s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">3 hábitos</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.2s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">2 metas</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.3s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Humor tracking</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.4s_forwards]">
              <X className="text-red-500 flex-shrink-0" size={20} />
              <span className="text-slate-500 dark:text-slate-400 line-through">Analytics avançado</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.5s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">1 frase motivacional/dia</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.55s_forwards]">
              <X className="text-red-500 flex-shrink-0" size={20} />
              <span className="text-slate-500 dark:text-slate-400 line-through">Coach IA</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.6s_forwards]">
              <X className="text-red-500 flex-shrink-0" size={20} />
              <span className="text-slate-500 dark:text-slate-400 line-through">Exportar</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.65s_forwards]">
              <span className="text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Anúncios:</span> Sim
              </span>
            </li>
          </ul>

          <Button
            variant="outline"
            className="w-full h-12 font-semibold border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300"
            disabled
          >
            Plano Atual
          </Button>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl p-8 relative transform md:scale-110 shadow-2xl hover:scale-115 transition-all duration-500">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="bg-amber-400 text-slate-900 px-4 py-1 rounded-full font-bold animate-pulse shadow-lg">
              <Sparkles className="inline mr-1" size={14} />
              Mais Popular
            </span>
          </div>

          <h3 className="text-2xl font-bold mb-4">Premium</h3>
          <div className="mb-6">
            <span className="text-6xl font-bold animate-[bounce_2s_ease-in-out_infinite]">
              R$ 19,90
            </span>
            <span className="text-lg opacity-90">/mês</span>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold opacity-90 mb-2">Tudo do Gratuito +</p>
          </div>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.1s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>20 hábitos</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.2s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>10 metas</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.3s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Analytics & heatmaps</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.4s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Coach IA 24/7 ilimitado</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.45s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>3 frases motivacionais/dia</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.5s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Exportar PDF/Excel</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.6s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Backup na nuvem</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.7s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Integrações</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.8s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Desafios de 21 dias</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.9s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Badges e certificados</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_1s_forwards]">
              <Check className="text-green-300 flex-shrink-0" size={20} />
              <span>Sem anúncios</span>
            </li>
          </ul>

          <a
            href="https://mpago.la/1dtw4nQ"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              localStorage.setItem('pendingPlan', 'premium');
              localStorage.setItem('checkoutTimestamp', Date.now().toString());
            }}
            className="block w-full h-14 bg-white text-indigo-600 hover:bg-slate-100 hover:scale-105 shadow-lg transform transition-all duration-300 rounded-lg font-bold flex items-center justify-center no-underline"
          >
            Assinar Premium
          </a>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 border-indigo-300 dark:border-indigo-800 hover:shadow-xl hover:border-indigo-500 hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Pro
          </h3>
          <div className="mb-2">
            <span className="text-5xl font-bold text-slate-900 dark:text-white">
              R$ 149
            </span>
            <span className="text-lg text-slate-500 dark:text-slate-400">/ano</span>
          </div>
          <div className="mb-6">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold inline-block">
              Economize 37%
            </span>
          </div>

          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.1s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Tudo do Premium</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.2s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Hábitos ilimitados</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.3s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Metas ilimitadas</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.4s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Acesso prioritário</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.5s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">Desafios premium</span>
            </li>
            <li className="flex items-center gap-2 opacity-0 animate-[fadeIn_0.3s_ease-in-out_0.6s_forwards]">
              <Check className="text-green-600 flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-300">API completa</span>
            </li>
          </ul>

          <a
            href="https://mpago.la/2wQm9EA"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              localStorage.setItem('pendingPlan', 'pro');
              localStorage.setItem('checkoutTimestamp', Date.now().toString());
            }}
            className="block w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl hover:scale-105 transition-all duration-300 rounded-lg font-semibold flex items-center justify-center no-underline"
          >
            Assinar Pro Anual
          </a>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 mt-12 max-w-3xl mx-auto hover:shadow-xl transition-all duration-300">
        <div className="text-center mb-4">
          <TrendingUp className="inline-block text-indigo-600 mb-2 animate-bounce" size={32} />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Ganhe com VitaCore
          </h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-center mb-6 text-lg">
          Indique o VitaCore e ganhe <span className="font-bold text-indigo-600 text-xl">20% de comissão</span> por cada assinatura
        </p>
        <div className="flex justify-center">
          <Button
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:scale-105 hover:shadow-xl transition-all duration-300 h-12 px-8 font-semibold"
            onClick={() => toast.info('Programa de afiliados em breve!')}
          >
            Seja Afiliado
          </Button>
        </div>
      </div>
    </div>
  );
}
