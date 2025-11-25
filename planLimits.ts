import { subscriptionStorage, type UserPlan } from './subscriptionStorage';

export interface PlanLimits {
  habits: number;
  goals: number;
  analytics: boolean;
  export: boolean;
  aiInsights: boolean;
  unlimitedHistory: boolean;
  customThemes: boolean;
}

export const planLimits: Record<UserPlan, PlanLimits> = {
  free: {
    habits: 3,
    goals: 2,
    analytics: false,
    export: false,
    aiInsights: false,
    unlimitedHistory: false,
    customThemes: false,
  },
  premium: {
    habits: 20,
    goals: 10,
    analytics: true,
    export: true,
    aiInsights: true,
    unlimitedHistory: true,
    customThemes: false,
  },
  pro: {
    habits: -1,
    goals: -1,
    analytics: true,
    export: true,
    aiInsights: true,
    unlimitedHistory: true,
    customThemes: true,
  },
};

export const checkLimit = (feature: keyof PlanLimits): number | boolean => {
  const { plan } = subscriptionStorage.get();
  return planLimits[plan][feature];
};

export const getCurrentPlan = (): UserPlan => {
  const { plan } = subscriptionStorage.get();
  return plan;
};

export const canAddItem = (currentCount: number, feature: 'habits' | 'goals'): boolean => {
  const limit = checkLimit(feature);
  if (typeof limit === 'number') {
    return limit === -1 || currentCount < limit;
  }
  return false;
};
