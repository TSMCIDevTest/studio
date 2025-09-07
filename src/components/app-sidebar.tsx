'use client';

import {
  Home,
  Users,
  Clapperboard,
  PlusSquare,
  User,
  Search,
  Flame,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import Link from 'next/link';
import { LiveIndicator } from './live-indicator';

export function AppSidebar() {
  return (
    <Sidebar collapsible="offcanvas" className="bg-sidebar-background">
      <SidebarHeader className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clapperboard className="size-6 text-primary" />
          <h1 className="text-xl font-bold">EchoChamber</h1>
        </div>
        <SidebarTrigger className="md:hidden" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive>
              <Link href="/">
                <Home />
                For You
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Users />
                Following
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Flame />
                <span className="flex-1">LIVE</span>
                <LiveIndicator />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <User />
                Profile
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button className="w-full bg-primary hover:bg-primary/90">
          <PlusSquare className="mr-2" /> Upload
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
