import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  User,
  Users,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Curriculum', href: '/dashboard/curriculum', icon: BookOpen },
  { label: 'Family', href: '/dashboard/family', icon: Users },
  { label: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { label: 'Account', href: '/dashboard/account', icon: User },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar - Light theme matching marketing */}
      <aside
        className={`
          fixed lg:sticky top-16 left-0 z-40
          w-64 h-[calc(100vh-4rem)]
          bg-white border-r border-gray-100
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-4 space-y-1 overflow-y-auto h-full">
          {/* Main Navigation */}
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);

            return (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => onClose()}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl
                  font-['Space_Grotesk'] text-sm font-medium
                  transition-all duration-200
                  ${active
                    ? 'bg-[#FF6B35] text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-[#1A1A2E]'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span>{link.label}</span>
                <ChevronRight className={`h-4 w-4 ml-auto transition-transform ${active ? 'rotate-90' : ''}`} />
              </Link>
            );
          })}

          {/* Help Section */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="px-4 text-xs font-['Space_Grotesk'] uppercase tracking-wider text-gray-400 mb-3">
              Need Help?
            </p>
            <Link
              to="/contact"
              onClick={() => onClose()}
              className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-gray-500 hover:text-[#1A1A2E] hover:bg-gray-100 transition-all"
            >
              <span>Contact Support</span>
            </Link>
            <Link
              to="/faq"
              onClick={() => onClose()}
              className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-gray-500 hover:text-[#1A1A2E] hover:bg-gray-100 transition-all"
            >
              <span>View FAQ</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
