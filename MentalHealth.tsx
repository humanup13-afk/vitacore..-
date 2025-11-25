import { useState } from 'react';
import { Brain, Smile, Wind, Heart, Bot } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MoodDiary from '@/components/mental-health/MoodDiary';
import MeditationTimer from '@/components/mental-health/MeditationTimer';
import BreathingExercise from '@/components/mental-health/BreathingExercise';
import SupportResources from '@/components/mental-health/SupportResources';
import MoodChart from '@/components/mental-health/MoodChart';
import CoachIA from '@/components/mental-health/CoachIA';

export default function MentalHealth() {
  const [activeTab, setActiveTab] = useState('diary');

  return (
    <div className="w-full space-y-6">
      <div className="w-full bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-2xl mb-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Saúde Mental</h1>
        <p className="text-lg opacity-90">Cuide da sua mente e emoções</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="diary" className="flex items-center gap-2">
            <Smile className="w-4 h-4" />
            <span className="hidden sm:inline">Humor</span>
          </TabsTrigger>
          <TabsTrigger value="meditation" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            <span className="hidden sm:inline">Meditação</span>
          </TabsTrigger>
          <TabsTrigger value="breathing" className="flex items-center gap-2">
            <Wind className="w-4 h-4" />
            <span className="hidden sm:inline">Respiração</span>
          </TabsTrigger>
          <TabsTrigger value="coach" className="flex items-center gap-2">
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">Coach IA</span>
          </TabsTrigger>
          <TabsTrigger value="support" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">Apoio</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="diary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <MoodDiary />
            </div>
            <div>
              <MoodChart />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="meditation">
          <MeditationTimer />
        </TabsContent>

        <TabsContent value="breathing">
          <BreathingExercise />
        </TabsContent>

        <TabsContent value="coach">
          <CoachIA />
        </TabsContent>

        <TabsContent value="support">
          <SupportResources />
        </TabsContent>
      </Tabs>
    </div>
  );
}
