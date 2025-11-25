export type GoalCategory = 'health' | 'career' | 'finance' | 'relationships' | 'personal';
export type GoalStatus = 'in_progress' | 'completed' | 'paused';
export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  order: number;
}

export interface SmartCriteria {
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timeBound: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  progress: number;
  deadline: string;
  status: GoalStatus;
  milestones: Milestone[];
  smart: SmartCriteria;
  quarter: Quarter;
  createdAt: string;
  lastUpdated?: string;
}

export interface WeeklyReview {
  id: string;
  date: string;
  wins: string[];
  challenges: string[];
  learnings: string[];
  adjustments: string[];
  rating: 1 | 2 | 3 | 4 | 5;
}
