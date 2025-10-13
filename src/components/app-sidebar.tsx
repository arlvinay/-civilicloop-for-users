'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, History, MessageSquareWarning, Truck, Settings, Phone } from 'lucide-react';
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
  { name: 'Call Helpline', href: 'tel:1-800-555-0123', icon: Phone },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {citizenNav.map((item) => (
        <SidebarMenuItem key={item.name}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href) && item.href !== '#'}
            tooltip={item.name}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.name}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
