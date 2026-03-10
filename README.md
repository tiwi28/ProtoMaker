# RoboSpark Kits - Robotics STEM Subscription Website

A complete, production-ready website shell for a robotics STEM kit subscription business. Built with React, TypeScript, Tailwind CSS, and react-three-fiber.

## Features

### Public Pages
- **Home** (`/`) - Landing page with 3D hero, tier preview, how it works, testimonials, FAQ
- **Tiers** (`/tiers`) - Compare all subscription plans
- **Tier 1** (`/tier-1`) - Starter plan waitlist
- **Tier 2** (`/tier-2`) - Learner plan with checkout (Stripe placeholder)
- **Tier 3** (`/tier-3`) - Creator plan waitlist
- **About** (`/about`) - Company story and values
- **FAQ** (`/faq`) - Frequently asked questions
- **Contact** (`/contact`) - Contact form
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration

### Dashboard (Private)
- **Overview** (`/dashboard`) - Subscription summary, progress, quick actions
- **Curriculum** (`/dashboard/curriculum`) - Kit list with access control
- **Kit Detail** (`/dashboard/kits/:id`) - Step-by-step instructions with CADASIO 3D viewer
- **Billing** (`/dashboard/billing`) - Subscription management, payment methods, invoices
- **Account** (`/dashboard/account`) - Profile settings, shipping address

### Key Components
- **3D Robot Hero** - Interactive Three.js robot with explode/wireframe modes
- **CADASIO Viewer** - Reusable iframe component for 3D assembly guides
- **Waitlist Forms** - Frontend-only forms for Tier 1 & 3
- **Mock Auth System** - Complete authentication flow with localStorage persistence
- **Mock Subscription System** - Tier-based access control

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui (40+ components)
- **3D Graphics**: React Three Fiber + Drei
- **Animations**: GSAP + ScrollTrigger
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd robospark-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Credentials
For testing the login/signup flow:
- Use any email with `@` symbol
- Password must be at least 6 characters
- The auth system is mocked and stores data in localStorage

## Project Structure

```
src/
├── components/
│   └── ui/
│       ├── custom/           # Custom components
│       │   ├── Navbar.tsx
│       │   ├── DashboardSidebar.tsx
│       │   ├── ProtectedRoute.tsx
│       │   ├── CadasioViewer.tsx
│       │   ├── Robot3D.tsx
│       │   └── WaitlistForm.tsx
│       └── ...               # shadcn/ui components
├── hooks/
│   ├── useAuth.ts           # Mock authentication hook
│   └── useSubscription.ts   # Mock subscription hook
├── types/
│   └── index.ts             # TypeScript types
├── data/
│   └── kits.ts              # Kit data, pricing, FAQs
├── pages/
│   ├── Home.tsx
│   ├── Tiers.tsx
│   ├── Tier1.tsx
│   ├── Tier2.tsx
│   ├── Tier3.tsx
│   ├── About.tsx
│   ├── FAQ.tsx
│   ├── Contact.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   └── dashboard/
│       ├── Overview.tsx
│       ├── Curriculum.tsx
│       ├── KitDetail.tsx
│       ├── Billing.tsx
│       └── Account.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Backend Integration Points

### Authentication
Current: Mock auth with localStorage

**To integrate with real backend:**
1. Replace `useAuth` hook API calls with your backend endpoints
2. Update `login()`, `signup()`, `logout()`, `updateProfile()` functions
3. Replace localStorage with HTTP-only cookies or JWT tokens

```typescript
// Example: Replace mock login with real API
const login = async (data: LoginFormData) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    return { success: false, error: 'Invalid credentials' };
  }
  
  const user = await response.json();
  setState({ user, isAuthenticated: true, isLoading: false });
  return { success: true };
};
```

### Subscription / Billing
Current: Mock subscription with localStorage

**To integrate with Stripe:**
1. Replace `useSubscription` hook with Stripe customer portal integration
2. Update checkout buttons to redirect to Stripe Checkout
3. Implement webhook handlers for subscription events

```typescript
// Example: Stripe Checkout integration
const handleCheckout = async () => {
  const response = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ priceId: 'price_xxx' }),
  });
  
  const { url } = await response.json();
  window.location.href = url;
};
```

### CADASIO Integration
The CADASIO viewer is a reusable iframe component. To use with your actual CADASIO projects:

```tsx
<CadasioViewer
  embedUrl="https://cadasio.com/viewer/YOUR-PROJECT-ID"
  title="Kit 01 Assembly"
  aspectRatio="16:9"
/>
```

### Waitlist Forms
Current: Frontend-only with console.log

**To integrate with backend:**
```typescript
// In WaitlistForm.tsx, replace the mock submission:
const handleSubmit = async (e: React.FormEvent) => {
  // ... validation
  
  const response = await fetch('/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...formData,
      tier: tierId,
    }),
  });
  
  if (response.ok) {
    setIsSuccess(true);
  }
};
```

### 3D Model Integration
The 3D hero uses simple geometries as a placeholder. To use your actual GLB model:

```tsx
// In Robot3D.tsx, replace the RobotKit component:
import { useGLTF } from '@react-three/drei';

function YourRobotModel({ exploded, wireframe }) {
  const { scene } = useGLTF('/path/to/your/model.glb');
  
  // Apply wireframe material if needed
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.wireframe = wireframe;
      }
    });
  }, [wireframe, scene]);
  
  // Apply exploded transform to parts
  useEffect(() => {
    // Move parts based on exploded state
    // Example: scene.getObjectByName('top_plate').position.y = exploded ? 0.5 : 0;
  }, [exploded, scene]);
  
  return <primitive object={scene} />;
}

useGLTF.preload('/path/to/your/model.glb');
```

## Brand Customization

### Colors
Edit CSS variables in `src/index.css`:

```css
:root {
  --deep-navy: #1B1D3D;      /* Primary background */
  --sunset-yellow: #F6B93B;   /* Primary accent/CTA */
  --circuit-blue: #4FACFE;    /* Secondary accent */
  --circuit-green: #00E5A8;   /* Success states */
  --circuit-pink: #FF6FA3;    /* Highlights */
}
```

### Typography
Fonts are loaded from Google Fonts in `index.css`:
- **Headings**: Nunito (700-900)
- **Body**: Inter (400-500)
- **Labels**: Space Grotesk (500-600)

### Logo
The logo is an inline SVG in the Navbar component. Replace with your own SVG or image.

## Deployment

### Build for production:
```bash
npm run build
```

### Deploy to Vercel:
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify:
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## Environment Variables

Create a `.env` file for environment-specific settings:

```env
# API Base URL
VITE_API_URL=https://api.robospark.io

# Stripe Publishable Key
VITE_STRIPE_PK=pk_test_xxx

# CADASIO Base URL
VITE_CADASIO_URL=https://cadasio.com/viewer
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use this as a starting point for your own projects.

## Support

For questions or issues, please open a GitHub issue or contact support@robospark.io
