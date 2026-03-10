import { useState, useCallback, useEffect } from 'react';
import type { User, ChildProfile, LoginFormData, SignupFormData } from '@/types';

// Mock user data for demonstration
// This will be replaced by Supabase Auth in production
const MOCK_USER: User = {
  id: 'user-001',
  email: 'parent@example.com',
  name: 'Sarah Johnson',
  shippingAddress: {
    street: '123 Innovation Drive',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    country: 'USA',
  },
  createdAt: '2024-01-15T00:00:00Z',
  children: [
    {
      id: 'child-001',
      name: 'Emma',
      age: 10,
      avatar: 'E',
      subscriptionTier: 'builder',
      subscriptionStatus: 'active',
      progress: {
        completedBuilds: 2,
        totalHours: 8,
        currentBuildId: 2,
      },
    },
  ],
};

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface UseAuthReturn extends AuthState {
  login: (data: LoginFormData) => Promise<{ success: boolean; error?: string }>;
  signup: (data: SignupFormData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  // Child profile management - will sync with Supabase in production
  addChild: (child: Omit<ChildProfile, 'id'>) => Promise<{ success: boolean; error?: string }>;
  updateChild: (childId: string, updates: Partial<ChildProfile>) => Promise<{ success: boolean; error?: string }>;
  removeChild: (childId: string) => Promise<{ success: boolean; error?: string }>;
}

// Storage key for persisting auth state
const AUTH_STORAGE_KEY = 'protomaker_auth';

export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  // Check for existing session on mount
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.user) {
          setState({
            user: parsed.user,
            isLoading: false,
            isAuthenticated: true,
          });
          return;
        }
      } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setState(prev => ({ ...prev, isLoading: false }));
  }, []);

  const login = useCallback(async (data: LoginFormData): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call - will be replaced by Supabase Auth
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock validation - accept any email with @ and password > 5
    if (!data.email.includes('@') || data.password.length < 6) {
      return { success: false, error: 'Invalid email or password' };
    }

    // Set mock user
    const user = { ...MOCK_USER, email: data.email };
    setState({
      user,
      isLoading: false,
      isAuthenticated: true,
    });

    // Persist to localStorage (will be replaced by Supabase session)
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }));

    return { success: true };
  }, []);

  const signup = useCallback(async (data: SignupFormData): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call - will be replaced by Supabase Auth
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock validation
    if (!data.email.includes('@')) {
      return { success: false, error: 'Please enter a valid email' };
    }
    if (data.password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }
    if (!data.name.trim()) {
      return { success: false, error: 'Please enter your name' };
    }

    // Create new user with first child
    const user: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      createdAt: new Date().toISOString(),
      children: [
        {
          id: `child-${Date.now()}`,
          name: 'My Child',
          age: parseInt(data.childAge) || 8,
          avatar: 'C',
        },
      ],
    };

    setState({
      user,
      isLoading: false,
      isAuthenticated: true,
    });

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }));

    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const updateProfile = useCallback(async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call - will be replaced by Supabase
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const updatedUser = { ...state.user, ...updates };
    setState(prev => ({
      ...prev,
      user: updatedUser,
    }));

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: updatedUser }));

    return { success: true };
  }, [state.user]);

  // Child profile management
  const addChild = useCallback(async (child: Omit<ChildProfile, 'id'>): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const newChild: ChildProfile = {
      ...child,
      id: `child-${Date.now()}`,
    };

    const updatedUser = {
      ...state.user,
      children: [...(state.user.children || []), newChild],
    };

    setState(prev => ({ ...prev, user: updatedUser }));
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: updatedUser }));

    return { success: true };
  }, [state.user]);

  const updateChild = useCallback(async (childId: string, updates: Partial<ChildProfile>): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const updatedChildren = state.user.children?.map(child =>
      child.id === childId ? { ...child, ...updates } : child
    ) || [];

    const updatedUser = { ...state.user, children: updatedChildren };
    setState(prev => ({ ...prev, user: updatedUser }));
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: updatedUser }));

    return { success: true };
  }, [state.user]);

  const removeChild = useCallback(async (childId: string): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!state.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const updatedChildren = state.user.children?.filter(child => child.id !== childId) || [];
    const updatedUser = { ...state.user, children: updatedChildren };

    setState(prev => ({ ...prev, user: updatedUser }));
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: updatedUser }));

    return { success: true };
  }, [state.user]);

  return {
    ...state,
    login,
    signup,
    logout,
    updateProfile,
    addChild,
    updateChild,
    removeChild,
  };
}
