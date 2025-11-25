import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Check, Brain, Dumbbell, Target, Calendar } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: Brain, title: 'Saúde Mental', desc: 'Meditação, diário e acompanhamento de humor' },
    { icon: Dumbbell, title: 'Fitness', desc: 'Treinos personalizados e controle de peso' },
    { icon: Target, title: 'Metas', desc: 'Planejamento e revisões semanais' },
    { icon: Calendar, title: 'Rotina', desc: 'Hábitos diários e controle de sono' }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Empresária',
      text: 'VitaCore transformou minha rotina. Consegui equilibrar trabalho e bem-estar!',
      rating: 5
    },
    {
      name: 'João Santos',
      role: 'Desenvolvedor',
      text: 'O melhor app de produtividade que já usei. A meditação guiada é incrível.',
      rating: 5
    },
    {
      name: 'Ana Costa',
      role: 'Designer',
      text: 'Perdi 8kg em 3 meses! O acompanhamento de treinos é muito completo.',
      rating: 5
    }
  ];

  const plans = [
    {
      name: 'Gratuito',
      price: 'R$ 0',
      features: ['3 tarefas por dia', '1 meta ativa', 'Recursos básicos', 'Anúncios'],
      cta: 'Começar Grátis'
    },
    {
      name: 'Premium',
      price: 'R$ 29,90',
      period: '/mês',
      features: ['Tarefas ilimitadas', 'Metas ilimitadas', 'Sem anúncios', 'Todos os recursos', 'Suporte prioritário'],
      cta: 'Assinar Premium',
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <header className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            VitaCore
          </h1>
          <Button onClick={() => navigate('/login')} variant="outline">
            Entrar
          </Button>
        </div>
      </header>

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Transforme Sua Vida
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Saúde mental, fitness, rotina e produtividade em um só lugar. Comece sua jornada de transformação hoje!
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/register')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            >
              Começar Grátis
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/pricing')}
            >
              Ver Planos
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Recursos Completos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900 hover:shadow-lg transition">
                <feature.icon className="w-12 h-12 text-indigo-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">O Que Dizem Nossos Usuários</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-500">★</span>
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{testimonial.text}</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Escolha Seu Plano</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl ${
                  plan.popular
                    ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105'
                    : 'bg-slate-50 dark:bg-slate-900'
                }`}
              >
                {plan.popular && (
                  <span className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-sm font-bold">
                    Mais Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mt-4 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-lg">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Check size={20} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => navigate(i === 0 ? '/register' : '/pricing')}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-white text-indigo-600 hover:bg-slate-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para Transformar Sua Vida?</h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a milhares de pessoas que já estão alcançando seus objetivos
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/register')}
            className="bg-white text-indigo-600 hover:bg-slate-100 px-8 py-6 text-lg"
          >
            Começar Grátis Agora
          </Button>
        </div>
      </section>

      <footer className="py-12 px-4 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">VitaCore</h3>
              <p className="text-slate-400">
                Seu app completo de bem-estar e produtividade
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => navigate('/termos')} className="hover:text-white">Termos de Uso</button></li>
                <li><button onClick={() => navigate('/privacidade')} className="hover:text-white">Política de Privacidade</button></li>
                <li><button onClick={() => navigate('/pricing')} className="hover:text-white">Planos</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <p className="text-slate-400">contato@vitacore.app</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 VitaCore. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
