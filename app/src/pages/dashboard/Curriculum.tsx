import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, Play, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { kits } from '@/data/kits';
import { useKitAccess } from '@/hooks/useSubscription';

interface CurriculumProps {
  activeChildId?: string;
}

function KitCard({ kit, index }: { kit: typeof kits[0]; index: number }) {
  const navigate = useNavigate();
  const { canAccess, requiredTier } = useKitAccess(kit.tier);

  const colors = ['#FF6B35', '#10B981', '#3B82F6'];
  const color = colors[index % colors.length];

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm
        ${canAccess ? '' : 'opacity-75'}
      `}
    >
      {/* Kit Header */}
      <div
        className="h-32 flex items-center justify-center relative"
        style={{ backgroundColor: `${color}10` }}
      >
        <span className="text-6xl">
          {['🤖', '🔍', '⚡'][index]}
        </span>
        {!canAccess && (
          <div className="absolute inset-0 bg-gray-100/70 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Lock className="h-6 w-6 text-gray-400" />
            </div>
          </div>
        )}
      </div>

      {/* Kit Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="px-3 py-1 rounded-full font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider"
            style={{ backgroundColor: `${color}15`, color }}
          >
            Kit 0{kit.id}
          </span>
          {canAccess && (
            <span className="px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              Unlocked
            </span>
          )}
        </div>

        <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-2">
          {kit.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4">
          {kit.description}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {kit.buildTime}
          </span>
          <span className="flex items-center gap-1">
            <Play className="h-4 w-4" />
            {kit.steps.length} steps
          </span>
        </div>

        {canAccess ? (
          <Button
            onClick={() => navigate(`/dashboard/curriculum/kits/${kit.id}`)}
            className="w-full"
            style={{ backgroundColor: color, color: '#FFFFFF' }}
          >
            Start Building
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-3">
              Requires {requiredTier} plan
            </p>
            <Button
              onClick={() => navigate('/pricing')}
              variant="outline"
              className="w-full border-gray-200 text-[#1A1A2E] hover:bg-gray-50"
            >
              Upgrade to Unlock
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Curriculum({ activeChildId = '1' }: CurriculumProps) {
  // Get child name based on activeChildId
  const childNames: Record<string, string> = { '1': 'Alex', '2': 'Sam' };
  const childName = childNames[activeChildId] || 'Builder';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-2">
          Curriculum
        </h1>
        <p className="text-gray-500">
          {childName}&apos;s complete robotics learning path, from beginner to advanced.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-500">Overall Progress</span>
          <span className="text-[#1A1A2E] font-semibold">33%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-gradient-to-r from-[#FF6B35] to-[#10B981] rounded-full" />
        </div>
        <p className="text-gray-400 text-sm mt-3">
          1 of 3 kits completed
        </p>
      </div>

      {/* Kit Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kits.map((kit, index) => (
          <KitCard key={kit.id} kit={kit} index={index} />
        ))}
      </div>

      {/* Learning Path */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] mb-6">
          Learning Path
        </h2>
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />

          {/* Timeline Items */}
          <div className="space-y-6">
            {[
              {
                kit: 'Kit 01',
                title: 'Motion Lab',
                description: 'Learn motor control and basic robotics',
                status: 'completed',
              },
              {
                kit: 'Kit 02',
                title: 'Sensor Station',
                description: 'Add sensors and autonomous behavior',
                status: 'in-progress',
              },
              {
                kit: 'Kit 03',
                title: 'Command Core',
                description: 'Master microcontrollers and custom circuits',
                status: 'locked',
              },
            ].map((item) => (
              <div key={item.kit} className="relative flex items-start gap-4 pl-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                    item.status === 'completed'
                      ? 'bg-[#10B981]'
                      : item.status === 'in-progress'
                      ? 'bg-[#FF6B35]'
                      : 'bg-gray-200'
                  }`}
                >
                  {item.status === 'completed' && (
                    <CheckCircle className="h-4 w-4 text-white" />
                  )}
                  {item.status === 'in-progress' && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                  {item.status === 'locked' && (
                    <Lock className="h-3 w-3 text-gray-400" />
                  )}
                </div>
                <div>
                  <span className="text-gray-400 text-sm">{item.kit}</span>
                  <h3 className="text-[#1A1A2E] font-semibold">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
