'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileText,
  Calendar,
  Bell,
  BarChart3,
  Users,
  Settings,
  BookOpen,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Kata Mutiara', href: '/quotes', icon: BookOpen },
  { name: 'Jadwal', href: '/scheduler', icon: Calendar },
  { name: 'Notifikasi', href: '/notifications', icon: Bell },
  { name: 'Analitik', href: '/analytics', icon: BarChart3 },
  { name: 'Pengguna', href: '/users', icon: Users, roles: ['super_admin'] },
  { name: 'Pengaturan', href: '/settings', icon: Settings },
];

interface SidebarProps {
  userRole?: string;
}

export function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();

  const filteredNavigation = navigation.filter((item) => {
    if (item.roles) {
      return item.roles.includes(userRole || '');
    }
    return true;
  });

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-xl font-bold">Kata Mutiara</h1>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {filteredNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
