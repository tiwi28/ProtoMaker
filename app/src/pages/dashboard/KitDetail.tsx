import { useParams, useNavigate } from 'react-router-dom';
import { Lock, Play, Clock, BookOpen, Zap, Target, ChevronLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CadasioViewer } from '@/components/ui/custom/CadasioViewer';
import { kits } from '@/data/kits';
import { useKitAccess } from '@/hooks/useSubscription';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function KitDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const kitId = parseInt(id || '1');
  const kit = kits.find(k => k.id === kitId);

  if (!kit) {
    return (
      <div className="text-center py-12">
        <p className="text-[#B8C0FF]">Kit not found</p>
        <Button onClick={() => navigate('/dashboard/curriculum')} className="mt-4">
          Back to Curriculum
        </Button>
      </div>
    );
  }

  const { canAccess, requiredTier } = useKitAccess(kit.tier);

  const tierColors: Record<string, string> = {
    tier1: '#F6B93B',
    tier2: '#00E5A8',
    tier3: '#FF6FA3',
  };

  const color = tierColors[kit.tier];

  // If no access, show subscription required message
  if (!canAccess) {
    return (
      <div className="space-y-8">
        <button
          onClick={() => navigate('/dashboard/curriculum')}
          className="flex items-center gap-2 text-[#B8C0FF] hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Curriculum
        </button>

        <div className="bg-[#2A2E5F] rounded-3xl p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1B1D3D] flex items-center justify-center">
            <Lock className="h-10 w-10 text-[#9AA3C0]" />
          </div>
          <h1 className="font-['Nunito'] font-bold text-3xl text-white mb-4">
            Subscription Required
          </h1>
          <p className="text-[#B8C0FF] mb-2">
            {kit.name} requires the {requiredTier} plan.
          </p>
          <p className="text-[#9AA3C0] mb-8">
            Upgrade your subscription to unlock this kit and continue your robotics journey.
          </p>
          <Button
            onClick={() => navigate('/tiers')}
            className="bg-[#F6B93B] text-[#1B1D3D] hover:bg-[#F6B93B]/90 font-['Space_Grotesk'] font-semibold uppercase tracking-wider h-12 px-8"
          >
            Upgrade Now
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/dashboard/curriculum')}
        className="flex items-center gap-2 text-[#B8C0FF] hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Curriculum
      </button>

      {/* Kit Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span
              className="px-3 py-1 rounded-full font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider"
              style={{ backgroundColor: `${color}20`, color }}
            >
              Kit 0{kit.id}
            </span>
            <span className="flex items-center gap-1 text-sm text-[#9AA3C0]">
              <Clock className="h-4 w-4" />
              {kit.buildTime}
            </span>
          </div>
          <h1 className="font-['Nunito'] font-bold text-3xl text-white">
            {kit.name}
          </h1>
          <p className="text-[#B8C0FF] mt-1">{kit.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#9AA3C0] text-sm">
            {kit.steps.filter(s => s.completed).length} of {kit.steps.length} steps completed
          </span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Instructions */}
        <div className="space-y-6">
          {/* Step List */}
          <div className="bg-[#2A2E5F] rounded-3xl p-6">
            <h2 className="font-['Nunito'] font-bold text-xl text-white mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#F6B93B]" />
              Build Steps
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              {kit.steps.map((step) => (
                <AccordionItem
                  key={step.id}
                  value={`step-${step.id}`}
                  className="bg-[#1B1D3D] rounded-xl border-none px-4"
                >
                  <AccordionTrigger className="text-white hover:no-underline py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          step.completed
                            ? 'bg-[#00E5A8] text-[#1B1D3D]'
                            : 'bg-[#3A3E6F] text-[#9AA3C0]'
                        }`}
                      >
                        {step.completed ? <Check className="h-4 w-4" /> : step.id}
                      </div>
                      <span className={step.completed ? 'text-[#B8C0FF]' : 'text-white'}>
                        {step.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#B8C0FF] pb-4 pl-11">
                    {step.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Concepts */}
          <div className="bg-[#2A2E5F] rounded-3xl p-6">
            <h2 className="font-['Nunito'] font-bold text-xl text-white mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5 text-[#4FACFE]" />
              What You Will Learn
            </h2>
            <ul className="space-y-2">
              {kit.concepts.map((concept, i) => (
                <li key={i} className="flex items-center gap-3 text-[#B8C0FF]">
                  <div className="w-2 h-2 rounded-full bg-[#4FACFE]" />
                  {concept}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div className="bg-[#2A2E5F] rounded-3xl p-6">
            <h2 className="font-['Nunito'] font-bold text-xl text-white mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-[#FF6FA3]" />
              Bonus Challenges
            </h2>
            <ul className="space-y-2">
              {kit.challenges.map((challenge, i) => (
                <li key={i} className="flex items-center gap-3 text-[#B8C0FF]">
                  <div className="w-2 h-2 rounded-full bg-[#FF6FA3]" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          {/* Video Placeholder */}
          <div className="bg-[#2A2E5F] rounded-3xl p-6">
            <h2 className="font-['Nunito'] font-bold text-xl text-white mb-4 flex items-center gap-2">
              <Play className="h-5 w-5 text-[#00E5A8]" />
              Video Tutorial
            </h2>
            <div className="aspect-video bg-[#1B1D3D] rounded-2xl flex items-center justify-center border-2 border-dashed border-[#3A3E6F]">
              <div className="text-center">
                <Play className="h-12 w-12 text-[#9AA3C0] mx-auto mb-3" />
                <p className="text-[#9AA3C0]">Video tutorial coming soon</p>
                <p className="text-[#9AA3C0] text-sm mt-1">
                  (Placeholder for embedded video)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - 3D Viewer */}
        <div className="lg:sticky lg:top-24 h-fit">
          <CadasioViewer
            embedUrl={kit.cadasioUrl}
            title={`${kit.name} - 3D Assembly`}
            aspectRatio="4:3"
          />

          {/* Quick Info */}
          <div className="mt-6 bg-[#2A2E5F] rounded-2xl p-6">
            <h3 className="font-['Nunito'] font-bold text-lg text-white mb-4">
              Quick Info
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9AA3C0]">Build Time</span>
                <span className="text-white">{kit.buildTime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9AA3C0]">Difficulty</span>
                <span className="text-white">
                  {kit.id === 1 ? 'Beginner' : kit.id === 2 ? 'Intermediate' : 'Advanced'}
                </span>
              </div>
              {kit.prerequisites && (
                <div className="flex justify-between text-sm">
                  <span className="text-[#9AA3C0]">Prerequisites</span>
                  <span className="text-white">{kit.prerequisites}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
