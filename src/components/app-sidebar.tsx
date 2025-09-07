'use client';

import {
  Home,
  Users,
  Clapperboard,
  PlusSquare,
  User,
  LogOut,
  LogIn,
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
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { LiveIndicator } from './live-indicator';

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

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
            <SidebarMenuButton asChild isActive={pathname === '/'}>
              <Link href="/">
                <Home />
                For You
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/following'}>
              <Link href="/following">
                <Users />
                Following
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/live'}>
              <Link href="/live">
                <Flame />
                <span className="flex-1">LIVE</span>
                <LiveIndicator />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/profile'}>
              <Link href="/profile">
                <User />
                Profile
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="flex flex-col gap-2">
        {user ? (
          <>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/upload">
                <PlusSquare className="mr-2" /> Upload
              </Link>
            </Button>
            <Button variant="outline" className="w-full" onClick={logout}>
              <LogOut className="mr-2" />
              Logout
            </Button>
          </>
        ) : (
          <Button asChild className="w-full">
            <Link href="/login">
              <LogIn className="mr-2" />
              Login
            </Link>
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
