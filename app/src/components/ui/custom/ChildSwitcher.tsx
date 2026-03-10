import { useState } from 'react';
import { ChevronDown, User } from 'lucide-react';

interface Child {
  id: string;
  name: string;
  currentKit: string;
  completedKits: number;
  avatar?: string;
}

interface ChildSwitcherProps {
  children: Child[];
  activeChildId: string;
  onSwitch: (childId: string) => void;
}

const mockChildren: Child[] = [
  { id: '1', name: 'Alex', currentKit: 'Motion Lab', completedKits: 2 },
  { id: '2', name: 'Sam', currentKit: 'Sensor Station', completedKits: 1 },
];

export function ChildSwitcher({ children = mockChildren, activeChildId, onSwitch }: ChildSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeChild = children.find(c => c.id === activeChildId) || children[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#FF6B35] transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-[#FF6B35]/10 flex items-center justify-center">
          <User className="h-4 w-4 text-[#FF6B35]" />
        </div>
        <span className="font-medium text-[#1A1A2E]">{activeChild.name}</span>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl border border-gray-100 shadow-lg z-50 overflow-hidden">
            <div className="p-2">
              <p className="px-3 py-2 text-xs font-['Space_Grotesk'] uppercase tracking-wider text-gray-400">
                Select Child
              </p>
              {children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => {
                    onSwitch(child.id);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors
                    ${child.id === activeChildId 
                      ? 'bg-[#FF6B35]/10 border border-[#FF6B35]/20' 
                      : 'hover:bg-gray-50'
                    }
                  `}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    ${child.id === activeChildId ? 'bg-[#FF6B35] text-white' : 'bg-gray-100 text-gray-500'}
                  `}>
                    <User className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${child.id === activeChildId ? 'text-[#FF6B35]' : 'text-[#1A1A2E]'}`}>
                      {child.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {child.currentKit} • {child.completedKits} completed
                    </p>
                  </div>
                  {child.id === activeChildId && (
                    <div className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                  )}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-100 p-2">
              <button className="w-full px-3 py-2 text-sm text-[#FF6B35] hover:bg-[#FF6B35]/5 rounded-lg transition-colors text-left">
                + Add another child
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
