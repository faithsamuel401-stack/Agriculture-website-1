// Navigation configuration
export const navConfig = {
  mainNav: [
    { label: 'Home', href: '/' },
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Logistics', href: '/logistics' },
    { label: 'Ag-Tools', href: '/ag-tools' },
    { label: 'Subscriptions', href: '/subscriptions' },
    { label: 'Compliance', href: '/compliance' },
  ],
  authNav: [
    { label: 'Login', href: '/login' },
    { label: 'Sign Up', href: '/signup' },
  ],
};

// Product categories
export const productCategories = [
  'All Products',
  'Seeds',
  'Fertilizers',
  'Equipment',
  'Organic Products',
  'Pesticides',
  'Tools',
];

// Subscription tiers
export const subscriptionTiers = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    features: [
      'Basic marketplace access',
      'Up to 10 product listings',
      'Email support',
      'Standard analytics',
    ],
  },
  {
    name: 'Professional',
    price: '$79',
    period: '/month',
    features: [
      'Advanced marketplace access',
      'Unlimited product listings',
      'Priority email & phone support',
      'Advanced analytics & insights',
      'Logistics dashboard',
      'Bulk import tools',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    features: [
      'Full platform access',
      'Dedicated account manager',
      'Custom integrations',
      '24/7 support',
      'Advanced compliance tools',
      'White-label options',
    ],
  },
];

// Compliance badges
export const complianceBadges = [
  { icon: '✓', label: 'USDA Certified' },
  { icon: '✓', label: 'Organic Certified' },
  { icon: '✓', label: 'GAP Certified' },
  { icon: '✓', label: 'Fair Trade' },
];
