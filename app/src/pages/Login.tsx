import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { LoginFormData } from '@/types';

interface LoginProps {
  onLogin: (data: LoginFormData) => Promise<{ success: boolean; error?: string }>;
}

// Circuit-board inspired ProtoMaker Logo
function CircuitLogo({ className = '' }: { className?: string }) {
  return (
    <svg 
      width="48" 
      height="48" 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main circuit board shape */}
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#1A1A2E" />
      
      {/* Circuit traces - horizontal */}
      <rect x="10" y="12" width="12" height="2" rx="1" fill="#FF6B35" />
      <rect x="10" y="23" width="8" height="2" rx="1" fill="#FFD23F" />
      <rect x="10" y="34" width="10" height="2" rx="1" fill="#FF6B35" />
      
      {/* Circuit traces - vertical */}
      <rect x="28" y="8" width="2" height="32" rx="1" fill="#FF6B35" />
      <rect x="36" y="8" width="2" height="20" rx="1" fill="#FFD23F" />
      
      {/* Connection nodes (circles) */}
      <circle cx="22" cy="13" r="2" fill="#FF6B35" />
      <circle cx="18" cy="24" r="2" fill="#FFD23F" />
      <circle cx="20" cy="35" r="2" fill="#FF6B35" />
      <circle cx="29" cy="28" r="2" fill="#FF6B35" />
      <circle cx="37" cy="18" r="2" fill="#FFD23F" />
      
      {/* Small decorative traces */}
      <rect x="24" y="18" width="4" height="1.5" rx="0.75" fill="#3B82F6" opacity="0.6" />
      <rect x="32" y="26" width="4" height="1.5" rx="0.75" fill="#3B82F6" opacity="0.6" />
    </svg>
  );
}

export function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  // Get the intended destination from location state
  const from = (location.state as { from?: string })?.from || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const result = await onLogin(formData);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Login failed. Please try again.');
    }

    setIsLoading(false);
  };

  const handleChange = (field: keyof LoginFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (error) setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center pt-16 pb-8 px-4">
      <div className="w-full max-w-md">
        {/* Logo - Circuit Board Style */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-3">
            <CircuitLogo />
            <span className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E]">
              Proto<span className="text-[#FF6B35]">Maker</span>
            </span>
          </Link>
        </div>

        {/* Login Card - Light theme matching landing */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <h1 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] text-center mb-2">
            Welcome back
          </h1>
          <p className="text-gray-500 text-center mb-6">
            Sign in to access your dashboard
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-gray-600 mb-2 block">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="parent@example.com"
                  required
                  className="pl-10 bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-600 mb-2 block">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange('password')}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="pl-10 pr-10 bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1A1A2E]"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-[#FF6B35] focus:ring-[#FF6B35]" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-[#FF6B35] hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-[#FF6B35] hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            Demo: Use any email with @ and password (6+ chars)
          </p>
        </div>
      </div>
    </div>
  );
}
