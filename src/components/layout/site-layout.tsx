'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { Navigation } from './navigation';
import { SiteLogo } from './site-logo';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <SidebarProvider defaultOpen={isClient ? !isMobile : true}>
      <Sidebar
        variant="sidebar"
        collapsible="icon"
        className={cn(
          'border-r transition-all duration-300',
          'group-data-[collapsible=icon]:w-[--sidebar-width-icon]'
        )}
      >
        <SidebarHeader className="h-16">
          <SiteLogo />
        </SidebarHeader>
        <SidebarContent>
          <Navigation />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
