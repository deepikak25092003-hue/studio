'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import {
  Home,
  Notebook,
  Calendar,
  ShieldAlert,
  Trophy,
  BrainCircuit,
} from 'lucide-react';

const routes = [
  { path: '/', name: 'Dashboard' },
  { path: '/journal', name: 'Journal' },
  { path: '/insights', name: 'AI Insights' },
  { path: '/calendar', name: 'Calendar' },
  { path: '/burnout-check', name: 'Burnout Check' },
  { path: '/achievements', name: 'Achievements' },
];

export function Header() {
  const pathname = usePathname();
  const route = routes.find(
    r => (r.path === '/' && pathname === r.path) || (r.path !== '/' && pathname.startsWith(r.path))
  );

  const title = route ? route.name : '';

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex w-full items-center">
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>
    </header>
  );
}
