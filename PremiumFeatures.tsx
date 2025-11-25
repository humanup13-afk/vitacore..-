import {
  BarChart3,
  Download,
  Sparkles,
  Users,
  Target,
  Palette,
  Cloud,
  Shield,
  Zap,
  Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: BarChart3,
    title: 'Analytics Avançado',
    description: 'Gráficos comparativos, correlações e heatmaps detalhados',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Download,
    title: 'Exportação Premium',
    description: 'PDF profissional, Excel e compartilhamento via link',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Sparkles,
    title: 'IA Personalizada',
    description: 'Coach virtual com sugestões e análise de padrões',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Target,
    title: 'Metas Ilimitadas',
    description: 'Crie quantas metas quiser com subtarefas em árvore',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Palette,
    title: 'Personalização Total',
    description: 'Temas customizados e widgets personalizáveis',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Cloud,
    title: 'Backup Automático',
    description: 'Sincronização multi-dispositivo e histórico infinito',
    gradient: 'from-sky-500 to-blue-500',
  },
  {
    icon: Users,
    title: 'Comunidade Premium',
    description: 'Grupo exclusivo, lives e desafios gamificados',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Zap,
    title: 'Integrações',
    description: 'Google Calendar, Apple Health, Notion e mais',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Suporte Prioritário',
    description: 'Resposta em 24h e onboarding personalizado',
    gradient: 'from-teal-500 to-cyan-500',
  },
];

export default function PremiumFeatures() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 border-2 border-indigo-200 dark:border-indigo-900">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-4">
          <Crown className="text-white" size={32} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Desbloqueie Recursos Premium
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Leve sua jornada de bem-estar para o próximo nível com ferramentas profissionais
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Button
          onClick={() => navigate('/pricing')}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl transition-all duration-300 hover:scale-105 h-14 px-8 text-lg font-bold"
        >
          Ver Planos e Preços
        </Button>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
          A partir de R$ 19,90/mês • Cancele quando quiser
        </p>
      </div>
    </div>
  );
}
