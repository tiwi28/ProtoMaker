import { useState, useCallback, useEffect } from 'react';
import type { Subscription, SubscriptionTier, BillingInterval } from '@/types';

// Storage key for persisting subscription state
const SUBSCRIPTION_STORAGE_KEY = 'protomaker_subscription';

// Default mock subscription - set to Builder active for demo
// This will be replaced by Stripe subscription data in production
const DEFAULT_MOCK_SUBSCRIPTION: Subscription = {
  tier: 'builder',
  status: 'active',
  interval: 'monthly',
  startDate: '2024-01-15T00:00:00Z',
  nextBillingDate: '2024-02-15T00:00:00Z',
  nextShipmentDate: '2024-02-01T00:00:00Z',
  amount: 49,
  // Placeholder for Stripe integration
  stripePriceId: 'price_builder_monthly',
  stripeSubscriptionId: 'sub_mock_001',
};

interface UseSubscriptionReturn {
  subscription: Subscription | null;
  isLoading: boolean;
  billingInterval: BillingInterval;
  setBillingInterval: (interval: BillingInterval) => void;
  // For demo purposes - allow toggling subscription state
  setMockSubscription: (sub: Subscription | null) => void;
  // Check if user has access to a specific tier
  hasAccess: (tier: SubscriptionTier) => boolean;
  // Check if subscription is active
  isActive: boolean;
  // Get current tier name
  currentTierName: string;
  // Get tier color
  getTierColor: (tier: SubscriptionTier) => string;
}

export function useSubscription(): UseSubscriptionReturn {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [billingInterval, setBillingInterval] = useState<BillingInterval>('monthly');

  // Load subscription on mount
  useEffect(() => {
    const stored = localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSubscription(parsed);
        setBillingInterval(parsed.interval || 'monthly');
      } catch {
        setSubscription(DEFAULT_MOCK_SUBSCRIPTION);
        localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_SUBSCRIPTION));
      }
    } else {
      setSubscription(DEFAULT_MOCK_SUBSCRIPTION);
      localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_SUBSCRIPTION));
    }
    setIsLoading(false);
  }, []);

  const setMockSubscription = useCallback((sub: Subscription | null) => {
    setSubscription(sub);
    if (sub) {
      localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(sub));
    } else {
      localStorage.removeItem(SUBSCRIPTION_STORAGE_KEY);
    }
  }, []);

  const hasAccess = useCallback((tier: SubscriptionTier): boolean => {
    if (!subscription || subscription.status !== 'active') {
      return false;
    }
    
    // Innovator has access to everything
    if (subscription.tier === 'innovator') {
      return true;
    }
    
    // Builder has access to starter and builder
    if (subscription.tier === 'builder') {
      return tier === 'starter' || tier === 'builder';
    }
    
    // Starter only has access to starter
    if (subscription.tier === 'starter') {
      return tier === 'starter';
    }
    
    return false;
  }, [subscription]);

  const isActive = subscription?.status === 'active';

  const currentTierName = (() => {
    switch (subscription?.tier) {
      case 'starter':
        return 'Starter';
      case 'builder':
        return 'Builder';
      case 'innovator':
        return 'Innovator';
      default:
        return 'No Active Plan';
    }
  })();

  const getTierColor = useCallback((tier: SubscriptionTier): string => {
    switch (tier) {
      case 'starter':
        return '#10B981'; // Success green
      case 'builder':
        return '#FF6B35'; // Maker orange
      case 'innovator':
        return '#3B82F6'; // Electric blue
      default:
        return '#9CA3AF'; // Medium gray
    }
  }, []);

  return {
    subscription,
    isLoading,
    billingInterval,
    setBillingInterval,
    setMockSubscription,
    hasAccess,
    isActive,
    currentTierName,
    getTierColor,
  };
}

// Helper hook for kit access control
export function useKitAccess(kitTier: 'starter' | 'builder' | 'innovator') {
  const { hasAccess, isActive, subscription, getTierColor } = useSubscription();
  
  const canAccess = hasAccess(kitTier);
  const requiredTier = (() => {
    switch (kitTier) {
      case 'starter':
        return 'Starter';
      case 'builder':
        return 'Builder';
      case 'innovator':
        return 'Innovator';
    }
  })();

  const tierColor = getTierColor(kitTier);

  return {
    canAccess,
    isActive,
    requiredTier,
    currentTier: subscription?.tier,
    tierColor,
  };
}
