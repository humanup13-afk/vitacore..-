import { ReactNode, useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import AdBanner from '@/components/AdBanner';
import MotivationalQuotes from '@/components/MotivationalQuotes';
import WaterReminder from '@/components/WaterReminder';
import { useStore } from '@/store/useStore';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const isPremium = useStore((state) => state.isPremium);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="fixed top-4 left-4 z-50 lg:hidden">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-12 h-12 bg-white dark:bg-slate-800 rounded-lg shadow-lg flex flex-col items-center justify-center gap-1.5 hover:scale-105 transition"
        >
          <div className="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded" />
          <div className="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded" />
          <div className="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded" />
        </button>
      </div>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header />

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      <main className={`pt-16 lg:pl-64 ${!isPremium() ? 'pb-20' : ''}`}>
        <div className="px-4 py-6 max-w-full">
          {children}
        </div>
      </main>

      {!isPremium() && <AdBanner />}
      <MotivationalQuotes />
      <WaterReminder />
    </div>
  );
}
