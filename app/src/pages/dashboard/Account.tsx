import { useState } from 'react';
import { User, Mail, MapPin, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { User as UserType } from '@/types';

interface AccountProps {
  user: UserType | null;
  onUpdateProfile: (updates: Partial<UserType>) => Promise<{ success: boolean; error?: string }>;
}

export function Account({ user, onUpdateProfile }: AccountProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    street: user?.shippingAddress?.street || '',
    city: user?.shippingAddress?.city || '',
    state: user?.shippingAddress?.state || '',
    zipCode: user?.shippingAddress?.zipCode || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setIsSuccess(false);

    const result = await onUpdateProfile({
      name: formData.name,
      shippingAddress: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: 'USA',
      },
    });

    if (result.success) {
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }

    setIsSaving(false);
  };

  const handleChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-2">
          Account Settings
        </h1>
        <p className="text-gray-500">
          Manage your profile and preferences.
        </p>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-6 flex items-center gap-2">
            <User className="h-5 w-5 text-[#FF6B35]" />
            Profile Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-gray-600 mb-2 block">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange('name')}
                  className="pl-10 bg-white border-2 border-gray-200 text-[#1A1A2E] focus:border-[#FF6B35] focus:ring-0"
                />
              </div>
            </div>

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
                  disabled
                  className="pl-10 bg-gray-50 border-2 border-gray-200 text-gray-500 cursor-not-allowed"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Contact support to change your email
              </p>
            </div>


          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-6 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#3B82F6]" />
            Shipping Address
          </h2>

          <div className="space-y-6">
            <div>
              <Label htmlFor="street" className="text-gray-600 mb-2 block">
                Street Address
              </Label>
              <Input
                id="street"
                type="text"
                value={formData.street}
                onChange={handleChange('street')}
                placeholder="123 Innovation Drive"
                className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="city" className="text-gray-600 mb-2 block">
                  City
                </Label>
                <Input
                  id="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange('city')}
                  placeholder="San Francisco"
                  className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
              </div>

              <div>
                <Label htmlFor="state" className="text-gray-600 mb-2 block">
                  State
                </Label>
                <Input
                  id="state"
                  type="text"
                  value={formData.state}
                  onChange={handleChange('state')}
                  placeholder="CA"
                  className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
              </div>

              <div>
                <Label htmlFor="zipCode" className="text-gray-600 mb-2 block">
                  ZIP Code
                </Label>
                <Input
                  id="zipCode"
                  type="text"
                  value={formData.zipCode}
                  onChange={handleChange('zipCode')}
                  placeholder="94102"
                  className="bg-white border-2 border-gray-200 text-[#1A1A2E] placeholder:text-gray-400 focus:border-[#FF6B35] focus:ring-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 px-8"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </Button>

          {isSuccess && (
            <div className="flex items-center gap-2 text-[#10B981]">
              <CheckCircle className="h-5 w-5" />
              <span>Saved successfully!</span>
            </div>
          )}
        </div>
      </form>

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <h2 className="font-['Nunito'] font-bold text-xl text-red-600 mb-4">
          Danger Zone
        </h2>
        <p className="text-red-500 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button
          variant="outline"
          onClick={() => alert('This would open account deletion confirmation')}
          className="border-red-300 text-red-600 hover:bg-red-50"
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
}
