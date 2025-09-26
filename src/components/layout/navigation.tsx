'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  Notebook,
  Calendar,
  ShieldAlert,
  Trophy,
  BrainCircuit,
} from 'lucide-react';

const routes = [
  { path: '/', name: 'Dashboard', icon: Home },
  { path: '/journal', name: 'Journal', icon: Notebook },
  { path: '/insights', name: 'AI Insights', icon: BrainCircuit },
  { path: '/calendar', name: 'Calendar', icon: Calendar },
  { path: '/burnout-check', name: 'Burnout Check', icon: ShieldAlert },
  { path: '/achievements', name: 'Achievements', icon: Trophy },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {routes.map(route => (
        <SidebarMenuItem key={route.path}>
          <SidebarMenuButton
            asChild
            tooltip={route.name}
            isActive={pathname === route.path}
            className="justify-start"
          >
            <Link href={route.path}>
              <route.icon className="shrink-0" />
              <span>{route.name}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
