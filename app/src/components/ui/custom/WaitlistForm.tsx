import { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { WaitlistFormData } from '@/types';

interface WaitlistFormProps {
  tierName: string;
  tierId: string;
}

export function WaitlistForm({ tierName }: WaitlistFormProps) {
  const [formData, setFormData] = useState<WaitlistFormData>({
    name: '',
    email: '',
    childAge: '',
    postalCode: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<WaitlistFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<WaitlistFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.childAge.trim()) {
      newErrors.childAge = "Please enter your child's age";
    } else {
      const age = parseInt(formData.childAge);
      if (isNaN(age) || age < 5 || age > 18) {
        newErrors.childAge = 'Please enter an age between 5 and 18';
      }
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Please enter your postal code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call - will be replaced with backend integration
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Waitlist submission:', {
      ...formData,
      tier: tierName,
      submittedAt: new Date().toISOString(),
    });

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (field: keyof WaitlistFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-lg">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#10B981]/10 flex items-center justify-center">
          <CheckCircle className="h-8 w-8 text-[#10B981]" />
        </div>
        <h3 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-2">
          You are on the list!
        </h3>
        <p className="text-gray-600 mb-4">
          Thank you for your interest in the {tierName} plan. We will email you at{' '}
          <span className="text-[#FF6B35] font-medium">{formData.email}</span> when spots open up.
        </p>
        <p className="text-sm text-gray-400">
          Expected availability: 2-3 weeks
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label htmlFor="name" className="text-gray-700 mb-2 block">
          Your Name
        </Label>
        <Input
          id="name"
          type="text"
          value={formData.name}
          onChange={handleChange('name')}
          placeholder="Sarah Johnson"
          className={`
            bg-white border-2 ${errors.name ? 'border-red-400' : 'border-gray-200'}
            text-[#1A1A2E] placeholder:text-gray-400
            focus:border-[#FF6B35] focus:ring-0 rounded-xl
          `}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email" className="text-gray-700 mb-2 block">
          Email Address
        </Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange('email')}
          placeholder="parent@example.com"
          className={`
            bg-white border-2 ${errors.email ? 'border-red-400' : 'border-gray-200'}
            text-[#1A1A2E] placeholder:text-gray-400
            focus:border-[#FF6B35] focus:ring-0 rounded-xl
          `}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="childAge" className="text-gray-700 mb-2 block">
            Child&apos;s Age
          </Label>
          <Input
            id="childAge"
            type="number"
            min="5"
            max="18"
            value={formData.childAge}
            onChange={handleChange('childAge')}
            placeholder="10"
            className={`
              bg-white border-2 ${errors.childAge ? 'border-red-400' : 'border-gray-200'}
              text-[#1A1A2E] placeholder:text-gray-400
              focus:border-[#FF6B35] focus:ring-0 rounded-xl
            `}
          />
          {errors.childAge && (
            <p className="mt-1 text-sm text-red-500">{errors.childAge}</p>
          )}
        </div>

        <div>
          <Label htmlFor="postalCode" className="text-gray-700 mb-2 block">
            Postal Code
          </Label>
          <Input
            id="postalCode"
            type="text"
            value={formData.postalCode}
            onChange={handleChange('postalCode')}
            placeholder="94102"
            className={`
              bg-white border-2 ${errors.postalCode ? 'border-red-400' : 'border-gray-200'}
              text-[#1A1A2E] placeholder:text-gray-400
              focus:border-[#FF6B35] focus:ring-0 rounded-xl
            `}
          />
          {errors.postalCode && (
            <p className="mt-1 text-sm text-red-500">{errors.postalCode}</p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 rounded-xl"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Joining Waitlist...
          </>
        ) : (
          'Join Waitlist'
        )}
      </Button>

      <p className="text-xs text-center text-gray-400">
        No spam, ever. We respect your privacy.
      </p>
    </form>
  );
}
