import { Sun, Moon, LogOut } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  const { theme, toggleTheme, setUser } = useStore();
  const navigate = useNavigate();
  const darkMode = theme === 'dark';

  const handleLogout = () => {
    localStorage.removeItem('wellness-user');
    setUser(null);
    toast.success('Logout realizado com sucesso!');
    navigate('/login');
  };

  return (
    <header className="fixed top-0 lg:left-64 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 z-30">
      <div className="h-full px-4 lg:px-4 pl-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            VitaCore
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="theme-toggle relative w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center hover:scale-110 transition-all duration-300"
          >
            <Sun
              className={`absolute w-5 h-5 text-amber-500 transition-all duration-500 ${
                darkMode ? 'rotate-180 scale-0' : 'rotate-0 scale-100'
              }`}
            />
            <Moon
              className={`absolute w-5 h-5 text-indigo-400 transition-all duration-500 ${
                darkMode ? 'rotate-0 scale-100' : '-rotate-180 scale-0'
              }`}
            />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                U
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut size={16} className="mr-2" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
