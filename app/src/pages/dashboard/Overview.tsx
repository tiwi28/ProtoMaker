import { Package, Calendar, ChevronRight, Play, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useSubscription } from '@/hooks/useSubscription';

interface OverviewProps {
  user?: { name: string } | null;
  activeChildId?: string;
}

// Mock data for monthly kits
const mockKits = {
  current: {
    id: 1,
    name: 'Motion Lab',
    description: 'Build a roaming robot and learn motion control basics.',
    progress: 65,
    step: 3,
    totalSteps: 6,
    image: '/images/kit-motion-lab.jpg',
  },
  completed: [
    { id: 0, name: 'Welcome Kit', completedDate: 'Jan 15, 2024', badge: 'Starter' },
  ],
  upcoming: {
    id: 2,
    name: 'Sensor Station',
    description: 'Add ultrasonic and light sensors to your robot.',
    shipsDate: 'Feb 1, 2024',
  },
};

export function Overview({ user: _user, activeChildId = '1' }: OverviewProps) {
  const navigate = useNavigate();
  const { subscription, currentTierName } = useSubscription();

  // Get child name based on activeChildId
  const childNames: Record<string, string> = { '1': 'Alex', '2': 'Sam' };
  const childName = childNames[activeChildId] || 'Builder';

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-2">
          Welcome back, {childName}!
        </h1>
        <p className="text-gray-500">
          Here&apos;s what&apos;s happening with your robotics journey.
        </p>
      </div>

      {/* Section 1: Current Kit */}
      <section>
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4 flex items-center gap-2">
          <Package className="h-5 w-5 text-[#FF6B35]" />
          Current Kit
        </h2>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Kit Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 rounded bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-medium">
                  In Progress
                </span>
              </div>
              <h3 className="font-['Nunito'] font-bold text-2xl text-[#1A1A2E] mb-2">
                {mockKits.current.name}
              </h3>
              <p className="text-gray-500 mb-4">
                {mockKits.current.description}
              </p>
              
              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-medium text-[#1A1A2E]">{mockKits.current.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#FF6B35] rounded-full transition-all duration-500"
                    style={{ width: `${mockKits.current.progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  Step {mockKits.current.step} of {mockKits.current.totalSteps}
                </p>
              </div>

              <Button
                onClick={() => navigate('/dashboard/curriculum')}
                className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
              >
                <Play className="mr-2 h-4 w-4" />
                Continue Build
              </Button>
            </div>

            {/* Kit Image Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-[#FFF0E6] to-[#FFF9E6] rounded-xl flex items-center justify-center">
              <div className="text-center">
                <Package className="h-12 w-12 text-[#FF6B35] mx-auto mb-2" />
                <p className="text-sm text-gray-500">{mockKits.current.image}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Completed Kits */}
      <section>
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-[#10B981]" />
          Completed Kits
        </h2>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {mockKits.completed.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {mockKits.completed.map((kit) => (
                <div key={kit.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-[#10B981]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1A1A2E]">{kit.name}</p>
                      <p className="text-sm text-gray-500">Completed {kit.completedDate}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded bg-gray-100 text-gray-600 text-xs font-medium">
                    {kit.badge}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No kits completed yet</p>
              <p className="text-sm text-gray-400 mt-1">Start building to see your progress!</p>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Next Kit */}
      <section>
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#3B82F6]" />
          Next Kit
        </h2>
        <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] rounded-2xl p-6 border border-[#3B82F6]/20">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 rounded bg-[#3B82F6]/10 text-[#3B82F6] text-xs font-medium">
                  Coming Soon
                </span>
              </div>
              <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-2">
                {mockKits.upcoming.name}
              </h3>
              <p className="text-gray-600 mb-3">
                {mockKits.upcoming.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                Ships {mockKits.upcoming.shipsDate}
              </div>
            </div>
            <div className="hidden sm:block w-20 h-20 rounded-xl bg-white/50 flex items-center justify-center">
              <Package className="h-8 w-8 text-[#3B82F6]/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Summary */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E]">
            Your Subscription
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider">
            Active
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-[#FF6B35]" />
            </div>
            <div>
              <p className="font-medium text-[#1A1A2E]">{currentTierName} Plan</p>
              <p className="text-sm text-gray-500">${subscription?.amount}/month</p>
            </div>
          </div>
          <Button
            onClick={() => navigate('/dashboard/billing')}
            variant="outline"
            className="border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
          >
            Manage
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
