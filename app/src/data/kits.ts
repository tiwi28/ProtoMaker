import type { Kit } from '@/types';

// Monthly build units - these are pilot units
// The platform is an ongoing ecosystem of monthly builds
export const kits: Kit[] = [
  {
    id: 1,
    name: 'Motion Lab',
    description: 'Your first step into robotics! Build a roaming robot and learn the basics of motion control.',
    tier: 'starter',
    features: [
      'DC motor + wheel kit',
      'Speed & direction coding',
      'Build a roaming bot',
    ],
    buildTime: '45 min',
    prerequisites: 'None - perfect for beginners!',
    cadasioUrl: 'https://cadasio.com/viewer/sample-kit-01',
    steps: [
      { id: 1, title: 'Unbox Your Kit', description: 'Identify all components and organize your workspace.', completed: true },
      { id: 2, title: 'Assemble the Chassis', description: 'Connect the base plate, motors, and wheels.', completed: true },
      { id: 3, title: 'Wire the Motors', description: 'Connect motor wires to the motor driver board.', completed: false },
      { id: 4, title: 'Install the Battery', description: 'Mount the battery pack and connect power.', completed: false },
      { id: 5, title: 'Upload Your First Code', description: 'Program basic forward and backward motion.', completed: false },
      { id: 6, title: 'Test and Calibrate', description: 'Run your bot and adjust speed settings.', completed: false },
    ],
    concepts: [
      'DC motor principles',
      'Basic circuitry',
      'Forward/reverse control',
      'Speed modulation (PWM)',
    ],
    challenges: [
      'Make your bot drive in a square pattern',
      'Create a "dance" routine with spins',
      'Build an obstacle course to navigate',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    name: 'Sensor Station',
    description: 'Add intelligence to your robot with ultrasonic and light sensors.',
    tier: 'builder',
    features: [
      'Ultrasonic + light sensors',
      'If-this-then-that logic',
      'Obstacle-avoiding robot',
    ],
    buildTime: '60 min',
    prerequisites: 'Complete Motion Lab',
    cadasioUrl: 'https://cadasio.com/viewer/sample-kit-02',
    steps: [
      { id: 1, title: 'Prepare Your Base', description: 'Start with your completed Motion Lab robot.', completed: false },
      { id: 2, title: 'Mount Ultrasonic Sensor', description: 'Attach the distance sensor to the front.', completed: false },
      { id: 3, title: 'Install Light Sensor', description: 'Add the photoresistor for light detection.', completed: false },
      { id: 4, title: 'Wire the Sensors', description: 'Connect sensor data lines to the controller.', completed: false },
      { id: 5, title: 'Program Detection Logic', description: 'Code obstacle detection and light response.', completed: false },
      { id: 6, title: 'Test Autonomous Mode', description: 'Watch your bot navigate on its own!', completed: false },
    ],
    concepts: [
      'Ultrasonic distance measurement',
      'Light sensing (LDR)',
      'Conditional programming',
      'Sensor fusion basics',
    ],
    challenges: [
      'Create a "follow the light" behavior',
      'Build a maze solver',
      'Program emergency stop when object is close',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    name: 'Command Core',
    description: 'Take full control with a microcontroller and breadboard for custom circuits.',
    tier: 'innovator',
    features: [
      'Microcontroller + breadboard',
      'Loops, functions, and remotes',
      'Design your own behavior',
    ],
    buildTime: '90 min',
    prerequisites: 'Complete Sensor Station',
    cadasioUrl: 'https://cadasio.com/viewer/sample-kit-03',
    steps: [
      { id: 1, title: 'Set Up the Breadboard', description: 'Learn breadboard layout and power rails.', completed: false },
      { id: 2, title: 'Install the Microcontroller', description: 'Mount your main processing unit.', completed: false },
      { id: 3, title: 'Build Custom Circuits', description: 'Add LEDs, buttons, and additional sensors.', completed: false },
      { id: 4, title: 'Program Functions', description: 'Create reusable code functions.', completed: false },
      { id: 5, title: 'Add Remote Control', description: 'Integrate Bluetooth or IR remote.', completed: false },
      { id: 6, title: 'Design Your Project', description: 'Build something uniquely yours!', completed: false },
    ],
    concepts: [
      'Microcontroller architecture',
      'Breadboard prototyping',
      'Function-based programming',
      'Wireless communication',
    ],
    challenges: [
      'Build a remote-controlled car',
      'Create an alarm system with sensors',
      'Design an autonomous line follower',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];

// Pricing tiers - skill-based with recommended ages
export const pricingTiers = [
  {
    id: 'starter',
    name: 'Starter',
    price: 39,
    interval: 'month',
    description: 'Perfect for young makers starting their journey',
    recommendedAges: '5-8',
    features: [
      'Monthly beginner builds',
      'Step-by-step 3D instructions',
      'Access to learning platform',
      'Email support',
      'Cancel anytime',
    ],
    cta: 'Join Waitlist',
    popular: false,
    waitlist: true,
  },
  {
    id: 'builder',
    name: 'Builder',
    price: 49,
    interval: 'month',
    description: 'Our most popular plan for growing engineers',
    recommendedAges: '8-13',
    features: [
      'Monthly intermediate builds',
      'Interactive 3D instructions',
      'AI assistant help',
      'Parent dashboard',
      'Progress tracking',
      'Priority support',
      'Cancel anytime',
    ],
    cta: 'Subscribe Now',
    popular: true,
    waitlist: false,
  },
  {
    id: 'innovator',
    name: 'Innovator',
    price: 69,
    interval: 'month',
    description: 'Advanced projects for serious young engineers',
    recommendedAges: '13+',
    features: [
      'Monthly advanced builds',
      'Full component library access',
      'Community challenges',
      'Early access to new kits',
      'Priority support',
      'Cancel anytime',
    ],
    cta: 'Join Waitlist',
    popular: false,
    waitlist: true,
  },
];

// Annual pricing (for toggle UI)
export const annualPricingTiers = [
  {
    id: 'starter-annual',
    name: 'Starter',
    price: 33,
    interval: 'month',
    annualPrice: 396,
    savings: 72,
    description: 'Perfect for young makers starting their journey',
    recommendedAges: '5-8',
    features: [
      'Monthly beginner builds',
      'Step-by-step 3D instructions',
      'Access to learning platform',
      'Email support',
      'Cancel anytime',
    ],
    cta: 'Join Waitlist',
    popular: false,
    waitlist: true,
  },
  {
    id: 'builder-annual',
    name: 'Builder',
    price: 41,
    interval: 'month',
    annualPrice: 492,
    savings: 96,
    description: 'Our most popular plan for growing engineers',
    recommendedAges: '8-13',
    features: [
      'Monthly intermediate builds',
      'Interactive 3D instructions',
      'AI assistant help',
      'Parent dashboard',
      'Progress tracking',
      'Priority support',
      'Cancel anytime',
    ],
    cta: 'Subscribe Now',
    popular: true,
    waitlist: false,
  },
  {
    id: 'innovator-annual',
    name: 'Innovator',
    price: 58,
    interval: 'month',
    annualPrice: 696,
    savings: 132,
    description: 'Advanced projects for serious young engineers',
    recommendedAges: '13+',
    features: [
      'Monthly advanced builds',
      'Full component library access',
      'Community challenges',
      'Early access to new kits',
      'Priority support',
      'Cancel anytime',
    ],
    cta: 'Join Waitlist',
    popular: false,
    waitlist: true,
  },
];

export const faqs = [
  {
    question: 'What age is ProtoMaker for?',
    answer: 'ProtoMaker has three tiers designed for different skill levels: Starter (ages 5-8), Builder (ages 8-13), and Innovator (ages 13+). However, these are recommendations—kids learn at their own pace, and many younger children excel with adult assistance.',
  },
  {
    question: 'Do I need to know coding?',
    answer: 'Not at all! Our kits start with visual, block-based coding that is easy to learn. As kids progress, we introduce text-based coding concepts gradually. The interactive 3D instructions and AI assistant make it simple for both kids and parents.',
  },
  {
    question: 'How does shipping work?',
    answer: 'Kits ship on the first of every month. You will receive an email notification when your kit ships with tracking information. Shipping is free within the United States.',
  },
  {
    question: 'What if my child gets stuck?',
    answer: 'Every build includes interactive 3D instructions. Our AI assistant is available to help answer questions. Builder and Innovator plans include priority support with faster response times.',
  },
  {
    question: 'Can I cancel or pause?',
    answer: 'Absolutely! You can cancel anytime from your account dashboard. You can also pause your subscription if you need a break. Any completed builds are yours to keep.',
  },
  {
    question: 'What materials are used?',
    answer: 'We use real engineering materials: aluminum, acrylic, 3D printed parts, and industry-standard microcontrollers. No cheap wooden toy parts—just real components that teach real skills.',
  },
];

export const testimonials = [
  {
    quote: "My daughter actually puts her phone down to build. She's learning real engineering skills that I never had access to at her age!",
    author: 'Maya R.',
    role: 'Parent of 10-year-old',
    avatar: 'M',
  },
  {
    quote: "It's the first subscription that feels like real learning—not just crafts. My son is genuinely excited about engineering now.",
    author: 'Jon T.',
    role: 'Parent of 12-year-old',
    avatar: 'J',
  },
  {
    quote: 'The 3D instructions are incredible. Even as a non-technical parent, I can help my daughter when she needs it.',
    author: 'Lisa K.',
    role: 'Parent of 9-year-old',
    avatar: 'L',
  },
];

// Why ProtoMaker is different - comparison points
export const differentiators = [
  {
    icon: 'cog',
    title: 'Real Materials',
    description: 'Aluminum, acrylic, 3D printed parts—no cheap wooden toy parts.',
  },
  {
    icon: 'chip',
    title: 'Real Microcontrollers',
    description: 'Industry-standard components used by professional engineers.',
  },
  {
    icon: 'wrench',
    title: 'Real Mechanisms',
    description: 'Learn actual engineering systems, not simplified toys.',
  },
  {
    icon: 'book-open',
    title: 'Structured Platform',
    description: 'Progressive curriculum that builds skills over time.',
  },
  {
    icon: 'zap',
    title: 'Interactive 3D Instructions',
    description: 'Step-by-step guidance with AI assistant support.',
  },
  {
    icon: 'users',
    title: 'Built for Families',
    description: 'Parent dashboard to track progress and manage multiple children.',
  },
];
