import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { User as UserType } from '@/types';

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
}

// Main navigation items (desktop)
const mainNavItems = [
  { label: 'Home', href: '/' },
  { 
    label: 'Subscriptions', 
    href: '/pricing',
    children: [
      { label: 'Starter', href: '/plan/starter' },
      { label: 'Builder', href: '/plan/builder' },
      { label: 'Innovator', href: '/plan/innovator' },
    ]
  },
  { label: 'Store', href: '/store' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar({ user, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subscriptionsOpen, setSubscriptionsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isDashboard = location.pathname.startsWith('/dashboard');

  // Check if a nav item is active
  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  // Check if any child route is active
  const isChildActive = (children: { href: string }[]) => {
    return children.some(child => location.pathname.startsWith(child.href));
  };

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setSubscriptionsOpen(false);
    navigate(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Circuit Board Style */}
          <Link to="/" className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <span className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">
              Proto<span className="text-[#FF6B35]">Maker</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {!isDashboard && mainNavItems.map((item) => {
              const active = isActive(item.href) || (item.children && isChildActive(item.children));
              
              if (item.children) {
                return (
                  <DropdownMenu key={item.label} open={subscriptionsOpen} onOpenChange={setSubscriptionsOpen}>
                    <DropdownMenuTrigger asChild>
                      <button
                        className={`
                          flex items-center gap-1 px-4 py-2 rounded-full font-['Space_Grotesk'] text-sm font-medium transition-all
                          ${active 
                            ? 'bg-[#FF6B35] text-white' 
                            : 'text-gray-600 hover:text-[#1A1A2E] hover:bg-gray-100'
                          }
                        `}
                      >
                        {item.label}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-40 bg-white border-gray-100">
                      {item.children.map((child) => (
                        <DropdownMenuItem
                          key={child.label}
                          onClick={() => handleNavClick(child.href)}
                          className="text-[#1A1A2E] hover:bg-gray-100 cursor-pointer"
                        >
                          {child.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`
                    px-4 py-2 rounded-full font-['Space_Grotesk'] text-sm font-medium transition-all
                    ${active 
                      ? 'bg-[#FF6B35] text-white' 
                      : 'text-gray-600 hover:text-[#1A1A2E] hover:bg-gray-100'
                    }
                  `}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 text-gray-600 hover:text-[#1A1A2E] hover:bg-gray-100"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm">{user.name.split(' ')[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white border-gray-100">
                  <DropdownMenuItem
                    onClick={() => navigate('/dashboard')}
                    className="text-[#1A1A2E] hover:bg-gray-100 cursor-pointer"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-100" />
                  <DropdownMenuItem
                    onClick={onLogout}
                    className="text-red-500 hover:bg-gray-100 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => navigate('/login')}
                  className="text-gray-600 hover:text-[#1A1A2E] hover:bg-gray-100"
                >
                  Log in
                </Button>
                <Button
                  onClick={() => navigate('/pricing')}
                  className="bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider text-sm"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-[#1A1A2E]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-2">
            {!isDashboard && mainNavItems.map((item) => {
              const active = isActive(item.href) || (item.children && isChildActive(item.children));
              
              if (item.children) {
                return (
                  <div key={item.label} className="space-y-1">
                    <button
                      className={`
                        block w-full text-left font-['Space_Grotesk'] text-sm font-medium py-2 px-3 rounded-lg
                        ${active ? 'bg-[#FF6B35] text-white' : 'text-gray-600'}
                      `}
                    >
                      {item.label}
                    </button>
                    <div className="pl-4 space-y-1">
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => handleNavClick(child.href)}
                          className="block w-full text-left text-sm text-gray-500 hover:text-[#1A1A2E] py-2 px-3"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`
                    block w-full text-left font-['Space_Grotesk'] text-sm font-medium py-2 px-3 rounded-lg
                    ${active ? 'bg-[#FF6B35] text-white' : 'text-gray-600 hover:bg-gray-100'}
                  `}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 border-t border-gray-100">
              {user ? (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/dashboard');
                    }}
                    className="block w-full text-left text-[#1A1A2E] py-2 px-3"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogout();
                    }}
                    className="block w-full text-left text-red-500 py-2 px-3"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/login');
                    }}
                    className="block w-full text-left text-gray-600 hover:text-[#1A1A2E] py-2 px-3"
                  >
                    Log in
                  </button>
                  <Button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate('/pricing');
                    }}
                    className="w-full mt-2 bg-[#FF6B35] text-white hover:bg-[#e55a2b] font-['Space_Grotesk'] font-semibold uppercase tracking-wider"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
