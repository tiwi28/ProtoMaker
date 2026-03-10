// User and Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  shippingAddress?: ShippingAddress;
  createdAt: string;
  // For Supabase integration: children will be a separate table
  children?: ChildProfile[];
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar?: string;
  // Placeholder for future Stripe integration
  subscriptionTier?: 'starter' | 'builder' | 'innovator' | null;
  subscriptionStatus?: 'active' | 'inactive' | 'cancelled';
  progress?: {
    completedBuilds: number;
    totalHours: number;
    currentBuildId?: number;
  };
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Subscription Types
export type SubscriptionTier = 'starter' | 'builder' | 'innovator' | null;
export type SubscriptionStatus = 'active' | 'inactive' | 'cancelled' | 'pending';
export type BillingInterval = 'monthly' | 'annual';

export interface Subscription {
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  interval: BillingInterval;
  startDate?: string;
  nextBillingDate?: string;
  nextShipmentDate?: string;
  amount?: number;
  // For Stripe integration
  stripePriceId?: string;
  stripeSubscriptionId?: string;
}

// Kit Types
export interface Kit {
  id: number;
  name: string;
  description: string;
  tier: 'starter' | 'builder' | 'innovator';
  features: string[];
  buildTime: string;
  prerequisites?: string;
  cadasioUrl: string;
  steps: KitStep[];
  concepts: string[];
  challenges: string[];
  videoUrl?: string;
}

export interface KitStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// Form Types
export interface WaitlistFormData {
  name: string;
  email: string;
  childAge: string;
  postalCode: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  childAge: string;
}

export interface ChildFormData {
  name: string;
  age: number;
}

// Dashboard Types
export interface ProgressData {
  completedBuilds: number;
  totalHours: number;
  currentBuild: number;
  buildProgress: number;
}

// Pricing Types
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  interval: string;
  annualPrice?: number;
  savings?: number;
  description: string;
  recommendedAges: string;
  features: string[];
  cta: string;
  popular: boolean;
  waitlist: boolean;
}
