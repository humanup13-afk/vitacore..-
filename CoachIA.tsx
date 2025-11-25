import { useState } from 'react';
import { Bot, Send, Sparkles, Lock } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';

interface Message {
  type: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const coachResponses = {
  ola: [
    'Oi! 😊 Como posso ajudar você hoje?',
    'Olá! Que bom te ver por aqui!',
    'Oi! Pronto para conversar?',
  ],
  como_vai: [
    'Estou aqui para te ajudar! E você, como está?',
    'Ótimo! Focado em te apoiar. Como você está se sentindo?',
    'Bem! Mas me conta, como está seu dia?',
  ],
  obrigado: [
    'Por nada! Estou aqui sempre que precisar! 💙',
    'Disponível sempre! Conte comigo!',
    'É um prazer ajudar! 😊',
  ],
  cansado: [
    'Cansaço é sinal de que precisa descansar. Que tal uma pausa? ☕',
    'Seu corpo está pedindo descanso. Tire 10min para relaxar.',
    'Descanse sem culpa. Você merece!',
  ],
  feliz: [
    'Que ótimo! Continue assim! 🎉',
    'Adorei saber! Aproveite esse momento!',
    'Felicidade é tudo! Celebre isso! 😄',
  ],
  ajuda: [
    'Claro! Me conte o que está acontecendo...',
    'Estou aqui. Pode desabafar, estou ouvindo.',
    'Vamos conversar. O que você precisa?',
  ],
  sozinho: [
    'Você não está sozinho(a). Estou aqui com você. ❤️',
    'Solidão é difícil. Que tal conversar com alguém querido?',
    'Eu estou aqui. Quer falar sobre isso?',
  ],
  saudacao: [
    'Olá! 😊 Como você está se sentindo hoje?',
    'Oi! É ótimo ter você aqui. Como posso ajudar?',
    'Olá! Estou aqui para te apoiar. Como está seu dia?',
  ],
  ansiedade: [
    'Entendo que está ansioso(a). Vamos fazer um exercício de respiração? Inspire por 4 segundos, segure por 4, expire por 4. Repita 3 vezes. 🌬️',
    'A ansiedade é desconfortável, mas passa. Tente focar no presente: cite 5 coisas que você vê, 4 que pode tocar, 3 que ouve, 2 que cheira, 1 que prova.',
    'Lembre-se: você já superou 100% dos dias difíceis até agora. Você é mais forte do que imagina! 💪',
  ],
  tristeza: [
    'Sinto muito que esteja se sentindo assim. É válido sentir tristeza. Que tal fazer algo pequeno que te traz alegria hoje? 🌈',
    'Momentos difíceis fazem parte da vida. Você não está sozinho(a). O que costuma te ajudar nesses momentos?',
    'Está tudo bem não estar bem. Seja gentil consigo mesmo(a) hoje. Pequenos passos contam! ❤️',
  ],
  estresse: [
    'Estresse é sinal de que você precisa de uma pausa. Que tal 5 minutos de meditação agora? Vá na aba Meditação! 🧘',
    'Para reduzir estresse: organize tarefas por prioridade, faça pausas de 5 min a cada hora, e lembre-se de respirar fundo.',
    'Seu corpo precisa de descanso. Dê a si mesmo(a) permissão para desacelerar. Você merece! 🌿',
  ],
  motivacao: [
    'Você é capaz de coisas incríveis! Pequenos progressos diários levam a grandes resultados. Continue! 🚀',
    'Acredite no seu potencial. Cada dia é uma nova oportunidade de ser a melhor versão de si mesmo(a)! ✨',
    'Você chegou até aqui. Isso já é uma vitória! Celebre cada pequeno avanço. 🎉',
  ],
  gratidao: [
    'Gratidão transforma dias comuns em extraordinários. Pelo que você é grato(a) hoje? 🙏',
    'Praticar gratidão melhora o humor! Liste 3 coisas boas do seu dia, mesmo que pequenas.',
    'Agradecer pelo que temos é o primeiro passo para a felicidade genuína. 💚',
  ],
  sono: [
    'Sono de qualidade é essencial! Tente desligar telas 1h antes de dormir e crie uma rotina relaxante. 😴',
    'Dificuldade para dormir? Experimente: quarto escuro, temperatura fresca, meditação antes de deitar.',
    'Seu corpo se recupera durante o sono. Priorize suas 7-8 horas. Você vai agradecer amanhã! 🌙',
  ],
  default: [
    'Entendo. Me conte mais sobre isso...',
    'Interessante. Como você se sente em relação a isso?',
    'Estou aqui para te ouvir. Continue...',
    'Obrigado por compartilhar. O que você acha que poderia te ajudar?',
    'Você está fazendo um ótimo trabalho ao refletir sobre isso. 💙',
  ],
};

export default function CoachIA() {
  const navigate = useNavigate();
  const userPlan = useStore((state) => state.userPlan);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  const processMessage = (userMsg: string): string => {
    const text = userMsg.toLowerCase();

    if (text.match(/\b(oi|ol[aá]|hey|ola)\b/)) return random(coachResponses.ola);
    if (text.match(/como vai|tudo bem|como est[aá]/)) return random(coachResponses.como_vai);
    if (text.match(/obrigad|valeu|thanks/)) return random(coachResponses.obrigado);
    if (text.match(/cansad|exaust|fadig/)) return random(coachResponses.cansado);
    if (text.match(/feliz|alegre|bem|[oó]timo/)) return random(coachResponses.feliz);
    if (text.match(/ajuda|socorro|n[aã]o sei/)) return random(coachResponses.ajuda);
    if (text.match(/sozinho|solid[aã]o|s[oó]\b/)) return random(coachResponses.sozinho);
    if (text.match(/ansied|nervos|preocup/)) return random(coachResponses.ansiedade);
    if (text.match(/trist|deprim|mal|chateado/)) return random(coachResponses.tristeza);
    if (text.match(/stress|estress|sobrecarreg/)) return random(coachResponses.estresse);
    if (text.match(/motiva|desanim|desistir/)) return random(coachResponses.motivacao);
    if (text.match(/grat|agrade[cç]/)) return random(coachResponses.gratidao);
    if (text.match(/sono|dormir|ins[oô]nia/)) return random(coachResponses.sono);

    return random(coachResponses.default);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      type: 'user',
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: Message = {
        type: 'ai',
        text: processMessage(inputMessage),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const isFree = userPlan === 'free';

  if (isFree) {
    return (
      <div className="relative">
        <div className="blur-md pointer-events-none bg-white dark:bg-slate-800 rounded-xl p-6 h-96">
          <div className="flex gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100"></div>
            <div className="flex-1 bg-slate-100 rounded-lg p-3"></div>
          </div>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 dark:bg-slate-900/95 rounded-xl">
          <Lock className="w-16 h-16 text-indigo-600 mb-4" />
          <h3 className="text-2xl font-bold mb-2">Coach IA Premium</h3>
          <p className="text-slate-600 dark:text-slate-400 text-center px-6 mb-4">
            Converse 24/7 com seu coach pessoal de bem-estar
          </p>
          <button
            onClick={() => navigate('/pricing')}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:scale-105 transition"
          >
            Desbloquear por R$ 19,90/mês
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
          <Bot className="w-7 h-7 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Coach IA VitaCore</h3>
          <p className="text-sm text-slate-500">Seu assistente de bem-estar 24/7</p>
        </div>
      </div>

      <div className="h-96 overflow-y-auto mb-4 space-y-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 mt-20">
            <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Comece a conversa! Como posso ajudar hoje?</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.type === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}

            <div
              className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl ${
                msg.type === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none shadow-sm'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${msg.type === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}
              >
                {msg.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {msg.type === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">👤</span>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                ></span>
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0.4s' }}
                ></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Digite sua mensagem..."
          className="flex-1 h-12 px-4 bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-indigo-600 outline-none"
        />
        <button
          onClick={handleSendMessage}
          disabled={!inputMessage.trim()}
          className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg flex items-center justify-center hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
