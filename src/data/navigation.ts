export interface PublicNavItem {
  label: string;
  href: string;
  isAnchor?: boolean;
}

export interface AppNavItem {
  id: string;
  label: string;
  path: string;
  iconName:
    | 'overview'
    | 'exercises'
    | 'plans'
    | 'track'
    | 'history'
    | 'analytics'
    | 'profile';
}

export const PUBLIC_NAV_ITEMS: PublicNavItem[] = [
  { label: 'HOME', href: '/#home', isAnchor: true },
  { label: 'EXERCISES', href: '/#categories', isAnchor: true },
  { label: 'WORKOUT PLANS', href: '/#planner', isAnchor: true },
  { label: 'PROGRESS', href: '/#progress', isAnchor: true },
];

export const APP_NAV_ITEMS: AppNavItem[] = [
  { id: 'overview', label: 'OVERVIEW', path: '/dashboard', iconName: 'overview' },
  { id: 'exercises', label: 'EXERCISE LIBRARY', path: '/exercises', iconName: 'exercises' },
  { id: 'plans', label: 'MY PLANS', path: '/plans', iconName: 'plans' },
  { id: 'track', label: 'TRACK WORKOUT', path: '/track', iconName: 'track' },
  { id: 'history', label: 'WORKOUT HISTORY', path: '/history', iconName: 'history' },
  { id: 'analytics', label: 'ANALYTICS', path: '/analytics', iconName: 'analytics' },
  { id: 'profile', label: 'PROFILE', path: '/profile', iconName: 'profile' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'TRAINING',
    links: [
      { label: 'Exercise Library', to: '/exercises' },
      { label: 'Workout Plans', to: '/plans' },
      { label: 'Track Workout', to: '/track' },
      { label: 'History', to: '/history' },
    ],
  },
  {
    heading: 'PERFORMANCE',
    links: [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Progress Analytics', to: '/analytics' },
      { label: 'Profile & Settings', to: '/profile' },
    ],
  },
  {
    heading: 'ACCOUNT',
    links: [
      { label: 'Create Account', to: '/register' },
      { label: 'Sign In', to: '/login' },
    ],
  },
];
