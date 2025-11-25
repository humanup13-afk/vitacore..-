import { useState, useEffect } from 'react';
import { Camera, Edit2, Mail, Calendar, Award, Flame, TrendingUp } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

interface UserData {
  name: string;
  email: string;
  avatar: string;
  bio: string;
  joinDate: string;
  interests: string[];
}

interface Stats {
  daysInApp: number;
  currentStreak: number;
  totalAchievements: number;
  level: number;
}

export default function Profile() {
  const user = useStore((state) => state.user);
  const userPlan = useStore((state) => state.userPlan);

  const [userData, setUserData] = useState<UserData>({
    name: '',
    email: '',
    avatar: '',
    bio: '',
    joinDate: '',
    interests: [],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<UserData>>({});
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [stats, setStats] = useState<Stats>({
    daysInApp: 0,
    currentStreak: 0,
    totalAchievements: 0,
    level: 1,
  });

  const avatarOptions = [
    '😊',
    '😎',
    '🤓',
    '🥳',
    '🚀',
    '💪',
    '🧘',
    '🎯',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
  ];

  useEffect(() => {
    loadUserData();
    calculateStats();
  }, [user]);

  const loadUserData = () => {
    if (!user) return;

    const storedProfile = localStorage.getItem('wellness-profile');
    if (storedProfile) {
      const profile = JSON.parse(storedProfile);
      setUserData(profile);
      setEditData(profile);
    } else {
      const profileData: UserData = {
        name: user.email?.split('@')[0] || 'Usuário',
        email: user.email || '',
        avatar: '😊',
        bio: 'Transformando minha vida com o VitaCore!',
        joinDate: new Date().toISOString(),
        interests: ['Saúde', 'Fitness', 'Produtividade'],
      };
      setUserData(profileData);
      setEditData(profileData);
      localStorage.setItem('wellness-profile', JSON.stringify(profileData));
    }
  };

  const calculateStats = () => {
    if (!user) return;

    const joinDate = new Date(userData.joinDate || new Date());
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24));

    const storedStats = localStorage.getItem('wellness-stats');
    let streak = 0;
    if (storedStats) {
      const stats = JSON.parse(storedStats);
      streak = stats.streak || 0;
    }

    const level = Math.floor(daysDiff / 7) + 1;

    setStats({
      daysInApp: daysDiff,
      currentStreak: streak,
      totalAchievements: 0,
      level,
    });
  };

  const handleSave = () => {
    if (!user) return;

    const updatedData = { ...userData, ...editData };
    localStorage.setItem('wellness-profile', JSON.stringify(updatedData));

    setUserData(updatedData);
    setIsEditing(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const handleAvatarChange = (avatar: string) => {
    if (!user) return;

    const updatedData = { ...userData, avatar };
    localStorage.setItem('wellness-profile', JSON.stringify(updatedData));

    setUserData(updatedData);
    setShowAvatarPicker(false);
    toast.success('Avatar atualizado!');
  };

  const getPlanBadge = () => {
    if (userPlan === 'pro') return '👑 PRO';
    if (userPlan === 'premium') return '💎 PREMIUM';
    return '⭐ FREE';
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 rounded-2xl text-white mb-6 relative">
        <div className="text-center">
          <div className="relative inline-block mb-4">
            {userData.avatar ? (
              userData.avatar.startsWith('http') ? (
                <img
                  src={userData.avatar}
                  alt="Avatar"
                  className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-indigo-600 flex items-center justify-center text-6xl">
                  {userData.avatar}
                </div>
              )
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-indigo-600 flex items-center justify-center text-6xl">
                {userData.name.charAt(0).toUpperCase()}
              </div>
            )}

            <button
              onClick={() => setShowAvatarPicker(!showAvatarPicker)}
              className="absolute bottom-0 right-0 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:scale-110 transition"
            >
              <Camera className="w-5 h-5 text-slate-800" />
            </button>

            {showAvatarPicker && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-2xl z-10 grid grid-cols-4 gap-2">
                {avatarOptions.map((avatar, i) => (
                  <button
                    key={i}
                    onClick={() => handleAvatarChange(avatar)}
                    className="w-12 h-12 rounded-full hover:scale-110 transition border-2 border-slate-200 dark:border-slate-600 hover:border-indigo-500"
                  >
                    {avatar.startsWith('http') ? (
                      <img src={avatar} alt="" className="w-full h-full rounded-full" />
                    ) : (
                      <span className="text-2xl">{avatar}</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-3 max-w-md mx-auto">
              <input
                type="text"
                value={editData.name || userData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="bg-white/10 border-2 border-white/30 rounded-lg px-4 py-2 text-center text-2xl font-bold w-full text-white placeholder-white/50"
                placeholder="Nome"
              />
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-2">{userData.name}</h1>
              <p className="text-lg opacity-80 flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                {userData.email}
              </p>
            </>
          )}

          <p className="text-sm mt-3 opacity-70 flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            Membro desde {new Date(userData.joinDate).toLocaleDateString('pt-BR')}
          </p>

          <div className="inline-block mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-full font-bold text-sm">
            {getPlanBadge()}
          </div>
        </div>

        <button
          onClick={() => {
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 flex items-center gap-2 transition"
        >
          <Edit2 className="w-4 h-4" />
          {isEditing ? 'Salvar' : 'Editar'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Calendar className="w-10 h-10 mx-auto mb-2 text-blue-600" />
          <p className="text-3xl font-bold text-blue-600">{stats.daysInApp}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Dias no App</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Flame className="w-10 h-10 mx-auto mb-2 text-orange-600" />
          <p className="text-3xl font-bold text-orange-600">{stats.currentStreak}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Streak Atual</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <Award className="w-10 h-10 mx-auto mb-2 text-amber-600" />
          <p className="text-3xl font-bold text-amber-600">{stats.totalAchievements}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Conquistas</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 text-center shadow-md">
          <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
          <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {stats.level}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Nível</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Sobre</h2>
        </div>

        {isEditing ? (
          <textarea
            value={editData.bio || userData.bio}
            onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
            className="w-full min-h-24 bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-lg p-3"
            placeholder="Conte sobre você..."
          />
        ) : (
          <p className="text-slate-600 dark:text-slate-300">{userData.bio}</p>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold mb-4">Interesses</h2>
        <div className="flex flex-wrap gap-2">
          {userData.interests.map((interest, i) => (
            <span
              key={i}
              className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-4 py-2 rounded-full text-sm font-semibold"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
