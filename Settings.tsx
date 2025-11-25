import { useState, useEffect } from 'react';
import { Save, Download, Upload, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();
  const userPlan = useStore((state) => state.userPlan);
  const [waterReminderEnabled, setWaterReminderEnabled] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState('pt');
  const [timeFormat, setTimeFormat] = useState('24h');

  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    achievements: true,
    goals: false,
    sleep: true,
  });

  const [dailyGoals, setDailyGoals] = useState({
    water: 8,
    steps: 10000,
    meditation: 10,
    sleep: 8,
    tasks: 5,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const storedUser = localStorage.getItem('wellness-user');
    if (!storedUser) return;

    const user = JSON.parse(storedUser);
    setEmail(user.email || '');

    const storedSettings = localStorage.getItem('wellness-settings');
    if (storedSettings) {
      const settings = JSON.parse(storedSettings);
      setName(settings.name || '');
      setLanguage(settings.language || 'pt');
      setTimeFormat(settings.timeFormat || '24h');
      setWaterReminderEnabled(settings.waterReminder || false);
      if (settings.notifications) setNotifications(settings.notifications);
      if (settings.dailyGoals) setDailyGoals(settings.dailyGoals);
    }
  };

  const saveGeneralSettings = () => {
    const settings = {
      name,
      language,
      timeFormat,
      notifications,
      waterReminder: waterReminderEnabled,
      dailyGoals,
    };
    localStorage.setItem('wellness-settings', JSON.stringify(settings));
    toast.success('Configurações salvas!');
  };

  const saveNotificationSettings = () => {
    saveGeneralSettings();
    toast.success('Notificações atualizadas!');
  };

  const saveDailyGoals = () => {
    saveGeneralSettings();
    toast.success('Metas diárias atualizadas!');
  };

  const handleExportData = () => {
    const data = {
      habits: localStorage.getItem('wellness_habits'),
      tasks: localStorage.getItem('wellness_tasks'),
      goals: localStorage.getItem('wellness_goals'),
      routines: localStorage.getItem('wellness_routines'),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vitacore-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    toast.success('Dados exportados com sucesso!');
  };

  const handleClearData = async () => {
    const confirmation = prompt('Digite DELETAR em maiúsculas para confirmar a remoção de todos os dados:');
    if (confirmation !== 'DELETAR') {
      toast.error('Operação cancelada');
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from('habits').delete().eq('user_id', user.id);
    await supabase.from('mood_logs').delete().eq('user_id', user.id);
    await supabase.from('workouts').delete().eq('user_id', user.id);
    await supabase.from('weight_log').delete().eq('user_id', user.id);

    localStorage.clear();
    toast.success('Dados removidos com sucesso!');
    setTimeout(() => window.location.reload(), 1500);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Configurações
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Personalize sua experiência
        </p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">Geral</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
          <TabsTrigger value="goals">Metas</TabsTrigger>
          <TabsTrigger value="appearance">Aparência</TabsTrigger>
          <TabsTrigger value="data">Dados</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Configurações Gerais</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome Completo</label>
                <Input
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  disabled
                  className="h-12 bg-slate-100 dark:bg-slate-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Idioma</label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt">🇧🇷 Português</SelectItem>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="es">🇪🇸 Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Formato de Hora</label>
                <Select value={timeFormat} onValueChange={setTimeFormat}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">12 horas</SelectItem>
                    <SelectItem value="24h">24 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              onClick={saveGeneralSettings}
              className="bg-indigo-600 hover:bg-indigo-700 h-12 px-6 mt-6"
            >
              <Save className="mr-2" size={18} />
              Salvar Alterações
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Notificações</h2>
            <div className="space-y-4">
              {Object.entries({
                dailyReminders: { label: 'Lembretes Diários', desc: 'Receber lembretes sobre humor, água e treino' },
                achievements: { label: 'Conquistas', desc: 'Notificações sobre badges e metas completas' },
                goals: { label: 'Metas', desc: 'Alertas sobre deadlines e falta de progresso' },
                sleep: { label: 'Sono', desc: 'Lembrete para ir dormir no horário' },
              }).map(([key, value]) => (
                <div key={key} className="flex justify-between items-start p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <div className="flex-1">
                    <p className="text-lg font-medium">{value.label}</p>
                    <p className="text-sm text-slate-500 mt-1">{value.desc}</p>
                  </div>
                  <Switch
                    checked={notifications[key as keyof typeof notifications]}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, [key]: checked })
                    }
                  />
                </div>
              ))}
            </div>

            <Button
              onClick={saveNotificationSettings}
              className="bg-indigo-600 hover:bg-indigo-700 h-12 px-6 mt-6"
            >
              <Save className="mr-2" size={18} />
              Salvar Notificações
            </Button>

            <div className="mt-6">
              <div className="flex justify-between items-start p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-2 border-amber-400">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-medium">Lembrete de Água (1h)</p>
                    {userPlan === 'free' && (
                      <span className="text-xs bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full font-bold">
                        PREMIUM
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    Notificação a cada hora para beber água
                  </p>
                </div>
                <Switch
                  checked={waterReminderEnabled && userPlan !== 'free'}
                  onCheckedChange={(checked) => {
                    if (userPlan === 'free') {
                      navigate('/pricing');
                      return;
                    }
                    setWaterReminderEnabled(checked);
                    saveNotificationSettings();
                    toast.success(checked ? 'Lembrete ativado! 💧' : 'Lembrete desativado');
                  }}
                />
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="mt-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Metas Diárias</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries({
                water: { emoji: '💧', label: 'Água (copos)', unit: 'copos' },
                steps: { emoji: '🚶', label: 'Passos', unit: 'passos' },
                meditation: { emoji: '🧘', label: 'Meditação', unit: 'min' },
                sleep: { emoji: '😴', label: 'Sono', unit: 'horas' },
                tasks: { emoji: '📝', label: 'Tarefas', unit: 'tarefas' },
              }).map(([key, value]) => (
                <div key={key} className="bg-white dark:bg-slate-700 rounded-lg p-6">
                  <div className="text-4xl mb-3">{value.emoji}</div>
                  <label className="text-lg font-semibold mb-3 block">{value.label}</label>
                  <Input
                    type="number"
                    value={dailyGoals[key as keyof typeof dailyGoals]}
                    onChange={(e) =>
                      setDailyGoals({ ...dailyGoals, [key]: parseInt(e.target.value) || 0 })
                    }
                    className="h-12"
                    placeholder={value.unit}
                  />
                </div>
              ))}
            </div>
            <Button
              onClick={saveDailyGoals}
              className="bg-indigo-600 hover:bg-indigo-700 h-12 px-6 mt-6"
            >
              <Save className="mr-2" size={18} />
              Salvar Metas
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="mt-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Aparência</h2>

            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3">Tema</h3>
              <div className="grid grid-cols-3 gap-4">
                {['Claro', 'Escuro', 'Auto'].map((theme) => (
                  <div
                    key={theme}
                    className="aspect-square rounded-xl border-4 border-slate-300 dark:border-slate-600 cursor-pointer hover:border-indigo-600 transition p-4 flex items-center justify-center"
                  >
                    <span className="text-lg font-medium">{theme}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Cor Principal</h3>
              <div className="flex gap-3">
                {['bg-indigo-600', 'bg-blue-600', 'bg-purple-600', 'bg-pink-600', 'bg-green-600', 'bg-orange-600', 'bg-red-600', 'bg-slate-600'].map((color) => (
                  <div
                    key={color}
                    className={`w-10 h-10 rounded-full cursor-pointer hover:ring-4 ring-offset-2 ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="data" className="mt-6">
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <Download className="text-blue-600 mb-3" size={36} />
              <h3 className="text-lg font-semibold mb-2">Exportar Dados</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                Baixe todos seus dados em formato JSON
              </p>
              <Button onClick={handleExportData} className="bg-blue-600 hover:bg-blue-700 h-12 px-6">
                <Download className="mr-2" size={18} />
                Exportar
              </Button>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
              <Upload className="text-green-600 mb-3" size={36} />
              <h3 className="text-lg font-semibold mb-2">Importar Dados</h3>
              <div className="border-2 border-dashed border-green-400 rounded-lg p-8 text-center text-sm text-slate-600 dark:text-slate-300">
                Arraste arquivo JSON ou clique para selecionar
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 rounded-lg p-6">
              <AlertTriangle className="text-red-600 mb-3" size={36} />
              <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-2">
                Zona de Perigo
              </h3>
              <p className="text-sm text-red-700 dark:text-red-400 mb-4">
                Esta ação não pode ser desfeita. Todos seus dados serão permanentemente removidos.
              </p>
              <Button
                onClick={handleClearData}
                variant="outline"
                className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white h-12 px-6"
              >
                Limpar Todos os Dados
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
