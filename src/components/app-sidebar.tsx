'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, History, Award, Map, Truck, BarChart2, Sprout } from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { useUser } from '@/context/user-provider';

const generatorNav = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Schedule Pickup', href: '/schedule', icon: PlusCircle },
  { name: 'Pickup History', href: '/history', icon: History },
  { name: 'Rewards', href: '/rewards', icon: Award },
];

const collectorNav = [
  { name: 'Job Board', href: '/collector/dashboard', icon: Map },
  { name: 'My Jobs', href: '/collector/jobs', icon: Truck },
  { name: 'Earnings', href: '/collector/earnings', icon: BarChart2 },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { role } = useUser();

  const navItems = role === 'collector' ? collectorNav : generatorNav;

  return (
    <SidebarMenu>
      {navItems.map((item) => (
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
       <SidebarMenuItem>
        <SidebarMenuButton isActive={pathname === '/impact'} tooltip="Environmental Impact">
            <Sprout />
            <span>Environmental Impact</span>
        </SidebarMenuButton>
        <SidebarMenuSub>
            <SidebarMenuSubItem>
                <Link href="#" passHref legacyBehavior>
                    <SidebarMenuSubButton>Your Forest</SidebarMenuSubButton>
                </Link>
            </SidebarMenuSubItem>
            <SidebarMenuSubItem>
                 <Link href="#" passHref legacyBehavior>
                    <SidebarMenuSubButton>CO2 Offset</SidebarMenuSubButton>
                </Link>
            </SidebarMenuSubItem>
        </SidebarMenuSub>
       </SidebarMenuItem>
    </SidebarMenu>
  );
}
