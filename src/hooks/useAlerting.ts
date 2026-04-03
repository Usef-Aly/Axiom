import { useEffect } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { toast } from 'sonner';

export const useAlerting = () => {
  const { webVitals, usage, subscription, activeProject } = useDashboardStore();

  // 1. Web Vitals Alerts
  useEffect(() => {
    if (webVitals.length === 0) return;
    const latest = webVitals[0];
    
    if (latest.rating === 'poor') {
      toast.error(`Critical Performance: ${latest.name} is ${latest.value.toFixed(0)}ms`, {
        description: `Detected on ${latest.url}`,
        duration: 5000,
      });
    } else if (latest.rating === 'needs-improvement') {
      toast.warning(`Performance Warning: ${latest.name} is ${latest.value.toFixed(0)}ms`, {
        description: `Detected on ${latest.url}`,
        duration: 3000,
      });
    }
  }, [webVitals]);

  // 2. Usage Alerts
  useEffect(() => {
    if (!usage || !subscription) return;
    
    const planLimits = {
      free: 10000,
      pro: 100000,
      enterprise: 1000000
    };
    const limit = planLimits[subscription.plan as keyof typeof planLimits];
    const usagePercent = (usage.requestCount / limit) * 100;

    if (usagePercent >= 90) {
      toast.error('Usage Limit Reached', {
        description: `Project ${activeProject?.name} has used ${usagePercent.toFixed(1)}% of its monthly quota.`,
        duration: 10000,
      });
    } else if (usagePercent >= 75) {
      toast.warning('Usage Warning', {
        description: `Project ${activeProject?.name} is approaching its monthly quota (${usagePercent.toFixed(1)}%).`,
        duration: 5000,
      });
    }
  }, [usage, subscription, activeProject]);

  // 3. Subscription Alerts
  useEffect(() => {
    if (subscription?.status === 'past_due') {
      toast.error('Payment Required', {
        description: 'Your subscription is past due. Please update your billing information to avoid service interruption.',
        duration: 0, // Persistent
      });
    }
  }, [subscription]);
};
