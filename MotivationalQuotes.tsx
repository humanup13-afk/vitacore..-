import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

interface Quote {
  text: string;
  category: string;
}

export default function MotivationalQuotes() {
  const userPlan = useStore((state) => state.userPlan);

  const [todayQuotes, setTodayQuotes] = useState<Quote[]>([]);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showQuote, setShowQuote] = useState(false);

  const allQuotes: Quote[] = [
    {
      text: 'Você é mais forte do que pensa e mais capaz do que imagina! 💪',
      category: 'motivacao',
    },
    {
      text: 'Cada pequeno passo te aproxima dos seus sonhos. Continue! 🚀',
      category: 'motivacao',
    },
    { text: 'Acredite no seu potencial. Você nasceu para brilhar! ✨', category: 'motivacao' },
    {
      text: 'Respire fundo. Você está fazendo o melhor que pode, e isso é suficiente. 🌬️',
      category: 'calma',
    },
    {
      text: 'Seja gentil consigo mesmo(a). Você merece amor e cuidado. ❤️',
      category: 'autocompaixao',
    },
    { text: 'Gratidão transforma dias comuns em extraordinários. 🙏', category: 'gratidao' },
    {
      text: 'Sua jornada é única. Não compare com a de ninguém. 🌈',
      category: 'autenticidade',
    },
    {
      text: 'Desafios são oportunidades disfarçadas. Você vai superar! 💎',
      category: 'resiliencia',
    },
    {
      text: 'Cuide da sua mente como cuida do seu corpo. Ambos merecem atenção. 🧠',
      category: 'saude',
    },
    {
      text: 'Hoje é um novo dia cheio de possibilidades. Aproveite! ☀️',
      category: 'positividade',
    },
    {
      text: 'Você já superou 100% dos seus piores dias. Lembre-se disso. 🌟',
      category: 'superacao',
    },
    {
      text: 'Pequenas vitórias merecem ser celebradas. Parabéns por chegar até aqui! 🎉',
      category: 'celebracao',
    },
    {
      text: 'Permita-se descansar sem culpa. Descanso é produtivo. 😴',
      category: 'descanso',
    },
    {
      text: 'Sua saúde mental é prioridade. Não tenha vergonha de pedir ajuda. 🤝',
      category: 'apoio',
    },
    {
      text: 'Você está escrevendo sua história. Faça valer a pena! 📖',
      category: 'proposito',
    },
    { text: 'Confie no processo. As coisas acontecem no tempo certo. ⏰', category: 'paciencia' },
    {
      text: 'Sua presença no mundo faz diferença. Acredite nisso! 🌍',
      category: 'impacto',
    },
    {
      text: 'Erros são lições disfarçadas. Aprenda e siga em frente. 📚',
      category: 'aprendizado',
    },
    {
      text: 'Você não precisa ser perfeito(a) para ser incrível. 💫',
      category: 'aceitacao',
    },
    {
      text: 'Meditação de 5 minutos pode transformar seu dia. Experimente! 🧘',
      category: 'pratica',
    },
    { text: 'Beba água, respire fundo, você consegue! 💧', category: 'autocuidado' },
    { text: 'Seu futuro eu agradece pelos cuidados de hoje. 🌱', category: 'futuro' },
    { text: 'Sorrir libera endorfina. Que tal sorrir agora? 😊', category: 'felicidade' },
    {
      text: 'Você é a prioridade da sua vida. Nunca esqueça disso. 👑',
      category: 'autoestima',
    },
  ];

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('quotesDate');
    const savedQuotes = localStorage.getItem('todayQuotes');

    if (savedDate !== today) {
      const maxQuotes = userPlan === 'free' ? 1 : 3;
      const shuffled = [...allQuotes].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, maxQuotes);

      localStorage.setItem('quotesDate', today);
      localStorage.setItem('todayQuotes', JSON.stringify(selected));
      setTodayQuotes(selected);

      setTimeout(() => setShowQuote(true), 2000);
    } else if (savedQuotes) {
      setTodayQuotes(JSON.parse(savedQuotes));
    }
  }, [userPlan, allQuotes]);

  const handleNextQuote = () => {
    if (currentQuoteIndex < todayQuotes.length - 1) {
      setCurrentQuoteIndex(currentQuoteIndex + 1);
    } else {
      setShowQuote(false);
    }
  };

  if (!showQuote || todayQuotes.length === 0) return null;

  const currentQuote = todayQuotes[currentQuoteIndex];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 max-w-md w-full text-white text-center shadow-2xl animate-in zoom-in duration-300 relative">
        <button
          onClick={() => setShowQuote(false)}
          className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        <Sparkles className="w-16 h-16 mx-auto mb-4 animate-pulse" />

        <h3 className="text-2xl font-bold mb-4">Mensagem do Dia</h3>

        <p className="text-xl leading-relaxed mb-6">{currentQuote.text}</p>

        <div className="flex justify-center gap-2 mb-4">
          {todayQuotes.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition ${
                idx === currentQuoteIndex ? 'bg-white w-8' : 'bg-white/40 w-2'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setShowQuote(false)}
            className="flex-1 bg-white/20 hover:bg-white/30 h-12 rounded-lg font-semibold transition"
          >
            Fechar
          </button>
          {currentQuoteIndex < todayQuotes.length - 1 && (
            <button
              onClick={handleNextQuote}
              className="flex-1 bg-white text-indigo-600 h-12 rounded-lg font-semibold hover:scale-105 transition"
            >
              Próxima →
            </button>
          )}
        </div>

        {userPlan === 'free' && (
          <p className="text-sm mt-4 opacity-80">⭐ Premium: receba 3 frases por dia</p>
        )}
      </div>
    </div>
  );
}
