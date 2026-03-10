import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Mail, Lock, User, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { SignupFormData } from '@/types';

interface SignupProps {
  onSignup: (data: SignupFormData) => Promise<{ success: boolean; error?: string }>;
}

export function Signup({ onSignup }: SignupProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<SignupFormData>({
    name: '',
    email: '',
    password: '',
    childAge: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const result = await onSignup(formData);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Signup failed. Please try again.');
    }

    setIsLoading(false);
  };

  const handleChange = (field: keyof SignupFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (error) setError(null);
  };

  return (
    <div className="min-h-screen bg-[#1B1D3D] flex items-center justify-center pt-16 pb-8 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="18" stroke="#FF6B35" strokeWidth="3" fill="none"/>
              <path d="M24 8L28 20H40L30 28L34 40L24 32L14 40L18 28L8 20H20L24 8Z" fill="#FFD23F"/>
            </svg>
            <span className="font-['Nunito'] font-bold text-2xl text-white">
              Proto<span className="text-[#FF6B35]">Maker</span>
            </span>
          </Link>
        </div>

        {/* Signup Card */}
        <div className="bg-[#2A2E5F] rounded-3xl p-8">
          <h1 className="font-['Nunito'] font-bold text-2xl text-white text-center mb-2">
            Create your account
          </h1>
          <p className="text-[#B8C0FF] text-center mb-6">
            Start your child&apos;s robotics journey today
          </p>

          {error && (
            <div className="bg-[#FF6FA3]/20 border border-[#FF6FA3]/50 rounded-xl p-4 mb-6">
              <p className="text-[#FF6FA3] text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name" className="text-[#B8C0FF] mb-2 block">
                Your Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9AA3C0]" />
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange('name')}
                  placeholder="Sarah Johnson"
                  required
                  className="pl-10 bg-[#1B1D3D] border-2 border-transparent text-white placeholder:text-[#9AA3C0] focus:border-[#F6B93B] focus:ring-0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="text-[#B8C0FF] mb-2 block">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9AA3C0]" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="parent@example.com"
                  required
                  className="pl-10 bg-[#1B1D3D] border-2 border-transparent text-white placeholder:text-[#9AA3C0] focus:border-[#F6B93B] focus:ring-0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="childAge" className="text-[#B8C0FF] mb-2 block">
                Child&apos;s Age
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9AA3C0]" />
                <Input
                  id="childAge"
                  type="number"
                  min="5"
                  max="18"
                  value={formData.childAge}
                  onChange={handleChange('childAge')}
                  placeholder="10"
                  className="pl-10 bg-[#1B1D3D] border-2 border-transparent text-white placeholder:text-[#9AA3C0] focus:border-[#F6B93B] focus:ring-0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-[#B8C0FF] mb-2 block">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9AA3C0]" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange('password')}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="pl-10 pr-10 bg-[#1B1D3D] border-2 border-transparent text-white placeholder:text-[#9AA3C0] focus:border-[#F6B93B] focus:ring-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9AA3C0] hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-xs text-[#9AA3C0] mt-1">
                Must be at least 6 characters
              </p>
            </div>

            <div className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                required
                className="mt-1 rounded border-[#3A3E6F] bg-[#1B1D3D] text-[#F6B93B]"
              />
              <span className="text-[#B8C0FF]">
                I agree to the{' '}
                <Link to="/terms" className="text-[#F6B93B] hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-[#F6B93B] hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F6B93B] text-[#1B1D3D] hover:bg-[#F6B93B]/90 font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#B8C0FF]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#F6B93B] hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
