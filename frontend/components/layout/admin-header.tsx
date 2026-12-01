'use client';

import { useState } from 'react';
import {
  Bell,
  Search,
  Moon,
  Sun,
  User,
  CheckCheck,
  CreditCard,
  UserPlus,
  Calendar,
  Trash2,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAuth } from '@/lib/auth/auth-context';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface AdminHeaderProps {
  sidebarCollapsed?: boolean;
}

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: 'user' | 'payment' | 'calendar';
}

const defaultNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'New Student Enrolled',
    description: 'Javohir Aliyev joined "Web Development" group',
    time: '10m ago',
    read: false,
    icon: 'user',
  },
  {
    id: '2',
    title: 'Payment Confirmed',
    description: 'Payment #1042 ($150) successfully processed',
    time: '45m ago',
    read: false,
    icon: 'payment',
  },
  {
    id: '3',
    title: 'Upcoming Class',
    description: 'Group "React Advanced" starts in 30 minutes',
    time: '2h ago',
    read: false,
    icon: 'calendar',
  },
];

export function AdminHeader({ sidebarCollapsed = false }: AdminHeaderProps) {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();

  const [notifications, setNotifications] = useState<NotificationItem[]>(defaultNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleLogout = async () => {
    await logout();
  };

  const handleProfileClick = () => {
    router.push('/admin/profile');
  };

  const initials = user?.login?.substring(0, 2).toUpperCase() || 'AD';

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 transition-all duration-300',
        sidebarCollapsed ? 'left-16' : 'left-64'
      )}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-6">
        {/* Search Bar with proper spacing */}
        <div className="flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search students, groups, courses..."
              className="pl-9 pr-4 w-full bg-background/50 focus:bg-background transition-colors"
            />
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {/* Interactive Notifications Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" title="Notifications">
                <Bell className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                {unreadCount > 0 && (
                  <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center bg-destructive text-destructive-foreground animate-pulse">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 sm:w-96 p-0" align="end">
              <div className="flex items-center justify-between border-b px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">Notifications</span>
                  {unreadCount > 0 && (
                    <Badge variant="secondary" className="text-xs px-1.5 py-0">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {unreadCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleMarkAllRead}
                      className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark read
                    </Button>
                  )}
                  {notifications.length > 0 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClearNotifications}
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      title="Clear all"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-border/50">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleToggleRead(item.id)}
                      className={cn(
                        'flex items-start gap-3 p-3.5 transition-colors cursor-pointer hover:bg-muted/50',
                        !item.read && 'bg-primary/5'
                      )}
                    >
                      <div className="mt-0.5 rounded-full p-2 bg-muted flex items-center justify-center">
                        {item.icon === 'payment' && (
                          <CreditCard className="h-4 w-4 text-emerald-500" />
                        )}
                        {item.icon === 'user' && (
                          <UserPlus className="h-4 w-4 text-sky-500" />
                        )}
                        {item.icon === 'calendar' && (
                          <Calendar className="h-4 w-4 text-amber-500" />
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <p
                            className={cn(
                              'text-sm leading-tight',
                              !item.read ? 'font-semibold text-foreground' : 'text-muted-foreground'
                            )}
                          >
                            {item.title}
                          </p>
                          <span className="text-[11px] text-muted-foreground">{item.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-normal line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      {!item.read && (
                        <span className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      )}
                    </div>
                  ))
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.login || 'Admin'}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.role || 'ADMIN'}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleProfileClick} className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive cursor-pointer" onClick={handleLogout}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

