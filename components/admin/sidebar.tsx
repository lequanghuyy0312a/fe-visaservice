"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, FileText, Plane, Users, Globe, Info, BookOpen, HelpCircle, CreditCard, Clock, Shield, Database, Settings } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface MenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'visa-service',
    label: 'Visa Service',
    icon: FileText,
    children: [
      { 
        id: 'vietnam-evisa', 
        label: 'Vietnam e-Visa', 
        href: '/admin/vietnam-evisa',
        icon: Globe
      },
      { 
        id: 'expedite-pending', 
        label: 'Expedite Pending E-Visa', 
        href: '/admin/expedite-pending',
        icon: Clock
      },
      { 
        id: 'fee', 
        label: 'Fee', 
        href: '/admin/fee',
        icon: CreditCard
      }
    ]
  },
  {
    id: 'airport-services',
    label: 'Airport Services',
    icon: Plane,
    children: [
      { 
        id: 'arrival-departure', 
        label: 'Arrival & Departure', 
        href: '/admin/arrival-departure',
        icon: Plane
      },
      { 
        id: 'time-ranges', 
        label: 'Time Ranges', 
        href: '/admin/time-ranges',
        icon: Clock
      },
      { 
        id: 'price-config', 
        label: 'Price Configuration', 
        href: '/admin/price-config',
        icon: Settings
      }
    ]
  },
  {
    id: 'nationality',
    label: 'Nationality',
    icon: Users,
    children: [
      { 
        id: 'national', 
        label: 'National', 
        href: '/admin/national',
        icon: Users
      },
      { 
        id: 'notify-content', 
        label: 'Notify Content', 
        href: '/admin/notify-content',
        icon: Info
      }
    ]
  },
  {
    id: 'information',
    label: 'Information',
    icon: Info,
    children: [
      { 
        id: 'news', 
        label: 'News', 
        href: '/admin/news',
        icon: BookOpen
      },
      { 
        id: 'qa', 
        label: 'Q & A', 
        href: '/admin/qa',
        icon: HelpCircle
      }
    ]
  },
  { 
    id: 'page-content', 
    label: 'Page Content', 
    href: '/admin/page-content',
    icon: Database
  },
  { 
    id: 'user-guide', 
    label: 'User Guide', 
    href: '/admin/user-guide',
    icon: BookOpen
  }
];

function SidebarMenuGroup({ item }: { item: MenuItem }) {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();
  const { state } = useSidebar();

  if (item.children && item.children.length > 0) {
    return (
      <Collapsible 
        open={isOpen && state === "expanded"} 
        onOpenChange={setIsOpen} 
        className="group/collapsible"
      >
        <SidebarGroup>
          <SidebarGroupLabel asChild>
            <CollapsibleTrigger className="group/label w-full">
              <div className="flex items-center gap-2">
                {item.icon && <item.icon className="h-4 w-4" />}
                <span>{item.label}</span>
              </div>
              <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
            </CollapsibleTrigger>
          </SidebarGroupLabel>
          <CollapsibleContent>
            <SidebarGroupContent>
              <SidebarMenuSub>
                {item.children.map((child) => (
                  <SidebarMenuSubItem key={child.id}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === child.href}
                    >
                      <Link href={child.href || '#'} className="flex items-center gap-2">
                        {child.icon && <child.icon className="h-4 w-4" />}
                        <span>{child.label}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </SidebarGroupContent>
          </CollapsibleContent>
        </SidebarGroup>
      </Collapsible>
    );
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={state === "collapsed" ? item.label : undefined}
            >
              <Link href={item.href || '#'} className="flex items-center gap-2">
                {item.icon && <item.icon className="h-4 w-4" />}
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function AdminSidebar() {
  const { state } = useSidebar();

  return (
    <Sidebar 
      collapsible="icon" 
      className="border-r"
    >
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              asChild
            >
              <Link href="/admin" className="flex items-center gap-2">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <Shield className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Admin Panel</span>
                  <span className="truncate text-xs text-muted-foreground">Management Console</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {menuItems.map((item) => (
          <SidebarMenuGroup key={item.id} item={item} />
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              tooltip={state === "collapsed" ? "Admin" : undefined}
            >
              <div className="flex aspect-square size-6 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white">
                <Shield className="size-3" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Admin</span>
                <span className="truncate text-xs text-muted-foreground">Administrator</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
