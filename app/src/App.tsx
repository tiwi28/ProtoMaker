import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Navbar } from '@/components/ui/custom/Navbar';
import { DashboardSidebar } from '@/components/ui/custom/DashboardSidebar';
import { ChildSwitcher } from '@/components/ui/custom/ChildSwitcher';
import { ProtectedRoute } from '@/components/ui/custom/ProtectedRoute';

// Public Pages
import { Home } from '@/pages/Home';
import { Pricing } from '@/pages/Pricing';
import { Starter } from '@/pages/Starter';
import { Builder } from '@/pages/Builder';
import { Innovator } from '@/pages/Innovator';
import { Store } from '@/pages/Store';
import { About } from '@/pages/About';
import { FAQ } from '@/pages/FAQ';
import { Contact } from '@/pages/Contact';
import { Login } from '@/pages/Login';
import { Signup } from '@/pages/Signup';

// Dashboard Pages
import { Overview } from '@/pages/dashboard/Overview';
import { Curriculum } from '@/pages/dashboard/Curriculum';
import { KitDetail } from '@/pages/dashboard/KitDetail';
import { Family } from '@/pages/dashboard/Family';
import { Billing } from '@/pages/dashboard/Billing';
import { Account } from '@/pages/dashboard/Account';

// Mock children data
const mockChildren = [
  { id: '1', name: 'Alex', currentKit: 'Motion Lab', completedKits: 2 },
  { id: '2', name: 'Sam', currentKit: 'Sensor Station', completedKits: 1 },
];

function DashboardLayout({ 
  user, 
  onUpdateProfile, 
  onLogout,
  onAddChild,
  onUpdateChild,
  onRemoveChild,
}: { 
  user: { id: string; name: string; email: string; createdAt: string; children?: any[] } | null;
  onUpdateProfile: (updates: any) => Promise<{ success: boolean; error?: string }>;
  onLogout: () => void;
  onAddChild: (child: any) => Promise<{ success: boolean; error?: string }>;
  onUpdateChild: (childId: string, updates: any) => Promise<{ success: boolean; error?: string }>;
  onRemoveChild: (childId: string) => Promise<{ success: boolean; error?: string }>;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeChildId, setActiveChildId] = useState('1');

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Top Bar - Light theme matching marketing */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-gray-500 hover:text-[#1A1A2E]"
            >
              <Menu className="h-6 w-6" />
            </button>
            <a href="/" className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <span className="font-['Nunito'] font-bold text-xl text-[#1A1A2E] hidden sm:inline">
                Proto<span className="text-[#FF6B35]">Maker</span>
              </span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            {/* Child Switcher */}
            <ChildSwitcher 
              children={mockChildren}
              activeChildId={activeChildId}
              onSwitch={setActiveChildId}
            />
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:text-[#1A1A2E] hover:bg-gray-200 text-sm font-medium transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <DashboardSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-4 lg:p-8 max-w-6xl">
          <Routes>
            <Route path="/" element={<Overview user={user} activeChildId={activeChildId} />} />
            <Route path="/curriculum" element={<Curriculum activeChildId={activeChildId} />} />
            <Route path="/curriculum/kits/:id" element={<KitDetail />} />
            <Route path="/family" element={
              <Family 
                user={user} 
                onAddChild={onAddChild}
                onUpdateChild={onUpdateChild}
                onRemoveChild={onRemoveChild}
              />
            } />
            <Route path="/billing" element={<Billing />} />
            <Route path="/account" element={<Account user={user} onUpdateProfile={onUpdateProfile} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  const { user, isLoading, login, signup, logout, updateProfile, addChild, updateChild, removeChild } = useAuth();
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Show Navbar only on non-dashboard pages */}
      {!isDashboard && <Navbar user={user} onLogout={logout} />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        
        {/* Plan Pages - New routes */}
        <Route path="/plan/starter" element={<Starter />} />
        <Route path="/plan/builder" element={<Builder />} />
        <Route path="/plan/innovator" element={<Innovator />} />
        
        {/* Legacy routes - redirect to new routes */}
        <Route path="/waitlist/starter" element={<Starter />} />
        <Route path="/checkout/builder" element={<Builder />} />
        <Route path="/waitlist/innovator" element={<Innovator />} />
        
        {/* Store */}
        <Route path="/store" element={<Store />} />
        
        {/* Other Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/signup" element={<Signup onSignup={signup} />} />

        {/* Dashboard Routes - Protected */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute user={user} isLoading={isLoading}>
              <DashboardLayout 
                user={user} 
                onUpdateProfile={updateProfile}
                onLogout={logout}
                onAddChild={addChild}
                onUpdateChild={updateChild}
                onRemoveChild={removeChild}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
