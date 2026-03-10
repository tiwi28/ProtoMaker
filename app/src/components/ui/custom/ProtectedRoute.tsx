import { Navigate, useLocation } from 'react-router-dom';
import type { User } from '@/types';

interface ProtectedRouteProps {
  user: User | null;
  isLoading: boolean;
  children: React.ReactNode;
}

export function ProtectedRoute({ user, isLoading, children }: ProtectedRouteProps) {
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1B1D3D] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#F6B93B] border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-[#B8C0FF] text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login, but save the intended destination
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
