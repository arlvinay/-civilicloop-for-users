'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, History, MessageSquareWarning, Truck, Settings } from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const citizenNav = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Track Vehicle', href: '/track-vehicle', icon: Truck },
  { name: 'Register Complaint', href: '/register-complaint', icon: MessageSquareWarning },
  { name: 'Service History', href: '/service-history', icon: History },
  { name: 'Settings', href: '#', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {citizenNav.map((item) => (
        <SidebarMenuItem key={item.name}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname.startsWith(item.href)}
              tooltip={item.name}
            >
              <item.icon />
              <span>{item.name}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
