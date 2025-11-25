import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Preencha todos os campos');
      return;
    }

    setLoading(true);

    const storedUsers = JSON.parse(localStorage.getItem('wellness-users') || '[]');
    const user = storedUsers.find((u: any) => u.email === email && u.password === password);

    setLoading(false);

    if (!user) {
      toast.error('Email ou senha incorretos');
      return;
    }

    const userData = { id: user.id, email: user.email };
    setUser(userData);
    localStorage.setItem('wellness-user', JSON.stringify(userData));
    toast.success('Login realizado com sucesso!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 transition-all duration-300">
          <h1 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-3xl font-bold text-center mb-2">
            VitaCore
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-center mb-8">
            Entre para continuar sua jornada de bem-estar
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-lg border-2 border-slate-200 dark:border-slate-600 focus:border-indigo-600 px-4 transition-all duration-300"
              />
            </div>

            <div>
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 rounded-lg border-2 border-slate-200 dark:border-slate-600 focus:border-indigo-600 px-4 transition-all duration-300"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/register"
              className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium transition-all duration-300"
            >
              Não tem uma conta? Criar conta
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
