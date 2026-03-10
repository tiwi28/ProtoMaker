import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Star, ArrowLeft, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pricingTiers, annualPricingTiers } from '@/data/kits';
import { GlobalCTA } from '@/components/ui/custom/GlobalCTA';

export function Pricing() {
  const navigate = useNavigate();
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('monthly');

  const tiers = billingInterval === 'monthly' ? pricingTiers : annualPricingTiers;

  return (
    <div className="min-h-screen bg-[#FAFBFC] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A2E] mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-['Nunito'] font-black text-4xl sm:text-5xl text-[#1A1A2E] mb-4">
            Choose your plan
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Flexible options for every family. All plans include free shipping and cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-2 p-1 bg-white rounded-full border border-gray-200">
            <button
              onClick={() => setBillingInterval('monthly')}
              className={`
                px-6 py-2 rounded-full text-sm font-medium transition-all
                ${billingInterval === 'monthly'
                  ? 'bg-[#FF6B35] text-white'
                  : 'text-gray-600 hover:text-[#1A1A2E]'
                }
              `}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingInterval('annual')}
              className={`
                px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2
                ${billingInterval === 'annual'
                  ? 'bg-[#FF6B35] text-white'
                  : 'text-gray-600 hover:text-[#1A1A2E]'
                }
              `}
            >
              Annual
              <span className={`
                text-xs px-2 py-0.5 rounded-full
                ${billingInterval === 'annual' ? 'bg-white/20' : 'bg-[#10B981]/10 text-[#10B981]'}
              `}>
                Save up to $132
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards - Subscription Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`
                relative rounded-2xl p-6 flex flex-col
                ${tier.popular
                  ? 'bg-white border-2 border-[#FF6B35] shadow-lg transform md:-translate-y-2'
                  : 'bg-white border border-gray-100'
                }
              `}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF6B35] text-white font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="flex justify-center gap-2 mb-2">
                  <span 
                    className="inline-block px-2 py-1 rounded text-xs font-medium"
                    style={{ 
                      backgroundColor: tier.id === 'starter' || tier.id === 'starter-annual' 
                        ? '#10B98115' 
                        : tier.id === 'builder' || tier.id === 'builder-annual'
                        ? '#FF6B3515'
                        : '#3B82F615',
                      color: tier.id === 'starter' || tier.id === 'starter-annual'
                        ? '#10B981'
                        : tier.id === 'builder' || tier.id === 'builder-annual'
                        ? '#FF6B35'
                        : '#3B82F6'
                    }}
                  >
                    Recommended ages {tier.recommendedAges}
                  </span>
                  {(tier.id === 'starter' || tier.id === 'starter-annual' || tier.id === 'innovator' || tier.id === 'innovator-annual') && (
                    <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-500">
                      Waitlist Only
                    </span>
                  )}
                </div>
                <h2 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-1">
                  {tier.name}
                </h2>
                <div className="flex items-baseline justify-center gap-1 mb-1">
                  <span className="text-4xl font-bold text-[#1A1A2E]">${tier.price}</span>
                  <span className="text-gray-500 text-sm">/{tier.interval}</span>
                </div>
                {billingInterval === 'annual' && (tier as { savings?: number }).savings && (
                  <p className="text-[#10B981] text-sm font-medium">
                    Save ${(tier as { savings?: number }).savings}/year
                  </p>
                )}
                <p className="text-gray-500 text-sm mt-2">{tier.description}</p>
              </div>

              <div className="flex-grow">
                <p className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                  What&apos;s included
                </p>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="h-4 w-4 text-[#10B981] mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={() => navigate(tier.waitlist ? `/plan/${tier.id.split('-')[0]}` : '/plan/builder')}
                  variant={tier.waitlist ? 'outline' : 'default'}
                  className={`
                    w-full font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12
                    ${tier.waitlist
                      ? 'border-gray-200 text-[#1A1A2E] hover:bg-gray-50'
                      : 'bg-[#FF6B35] text-white hover:bg-[#e55a2b]'
                    }
                  `}
                >
                  {tier.cta}
                </Button>
                <Button
                  onClick={() => navigate(`/plan/${tier.id.split('-')[0]}`)}
                  variant="ghost"
                  className="w-full text-gray-500 hover:text-[#1A1A2E]"
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* In-Person (GTA Only) Plan */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-[#1A1A2E] to-[#2d2d44] rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B35]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid md:grid-cols-3 gap-6 items-center relative z-10">
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B35]/20 text-[#FF6B35] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="h-3 w-3" />
                    Local Program
                  </span>
                </div>
                <h2 className="font-['Nunito'] font-bold text-2xl md:text-3xl text-white mb-2">
                  In-Person <span className="text-[#FFD23F]">(GTA Only)</span>
                </h2>
                <p className="text-gray-300 mb-4">
                  For students who want in-person engineering mentorship and advanced robotics experiences.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#10B981]" />
                    VEX IQ robotics teams
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#10B981]" />
                    VEX V5 robotics teams
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#10B981]" />
                    Advanced maker projects
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#10B981]" />
                    High school capstone engineering projects
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-start md:items-end">
                <a
                  href="https://www.ct839.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto"
                >
                  <Button
                    className="w-full md:w-auto bg-white text-[#1A1A2E] hover:bg-gray-100 font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 px-6"
                  >
                    Learn More
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] text-center mb-8">
            Compare plans
          </h2>
          
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100 bg-[#FAFBFC]">
              <div className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-gray-400">
                Feature
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                Starter
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-[#FF6B35]">
                Builder
              </div>
              <div className="text-center font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Innovator
              </div>
            </div>

            {[
              { feature: 'Monthly builds', starter: true, builder: true, innovator: true },
              { feature: '3D instructions', starter: true, builder: true, innovator: true },
              { feature: 'AI assistant', starter: false, builder: true, innovator: true },
              { feature: 'Parent dashboard', starter: false, builder: true, innovator: true },
              { feature: 'Progress tracking', starter: false, builder: true, innovator: true },
              { feature: 'Priority support', starter: false, builder: true, innovator: true },
              { feature: 'Full component access', starter: false, builder: false, innovator: true },
              { feature: 'Community challenges', starter: false, builder: false, innovator: true },
              { feature: 'Early access', starter: false, builder: false, innovator: true },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100 last:border-b-0">
                <div className="text-gray-600 text-sm">{row.feature}</div>
                <div className="text-center">
                  {row.starter ? (
                    <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </div>
                <div className="text-center bg-[#FFF0E6] -my-4 py-4">
                  {row.builder ? (
                    <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </div>
                <div className="text-center">
                  {row.innovator ? (
                    <Check className="h-5 w-5 text-[#10B981] mx-auto" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Link */}
        <div className="text-center">
          <p className="text-gray-600">
            Have questions?{' '}
            <button
              onClick={() => navigate('/faq')}
              className="text-[#FF6B35] hover:underline font-medium"
            >
              Check our FAQ
            </button>
          </p>
        </div>
      </div>

      <GlobalCTA />
    </div>
  );
}
