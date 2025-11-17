import { lazy } from 'react';

// Lazy load pages for better performance
export const Home = lazy(() => import('@/pages/Home'));
export const ScanDocument = lazy(() => import('@/pages/ScanDocument/index'));
export const Documents = lazy(() => import('@/pages/Documents/index'));
export const Images = lazy(() => import('@/pages/Images/index'));
export const History = lazy(() => import('@/pages/History/index'));
export const Folders = lazy(() => import('@/pages/Folders/index'));
export const Settings = lazy(() => import('@/pages/Settings/index'));

// Route configuration
export interface RouteConfig {
  path: string;
  component: React.LazyExoticComponent<() => React.JSX.Element>;
  title: string;
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    component: Home,
    title: 'Dashboard',
  },
  {
    path: '/scan',
    component: ScanDocument,
    title: 'Scan Document',
  },
  {
    path: '/documents',
    component: Documents,
    title: 'Documents',
  },
  {
    path: '/images',
    component: Images,
    title: 'Images',
  },
  {
    path: '/history',
    component: History,
    title: 'History',
  },
  {
    path: '/folders',
    component: Folders,
    title: 'Folders',
  },
  {
    path: '/settings',
    component: Settings,
    title: 'Settings',
  },
];

