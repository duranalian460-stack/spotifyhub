import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import {
  KeySquare,
  Key,
  Clock,
  Unlink,
  BarChart3,
  Database,
  MessageSquare,
  LogOut,
  Music,
  Menu,
  X,
  ShoppingBag,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const userNav = [
  { label: 'Redeem Key', path: '/dashboard/redeem', icon: Key },
  { label: 'My Keys', path: '/dashboard/my-keys', icon: KeySquare },
  { label: 'Cooldowns', path: '/dashboard/cooldowns', icon: Clock },
  { label: 'Unbind', path: '/dashboard/unbind', icon: Unlink },
];

const adminNav = [
  { label: 'Statistics', path: '/admin/statistics', icon: BarChart3 },
  { label: 'Keys', path: '/admin/keys', icon: KeySquare },
  { label: 'Stock', path: '/admin/stock', icon: Database },
  { label: 'Requests', path: '/admin/unbind-requests', icon: MessageSquare },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = currentUser?.role === 'admin';
  const navItems = isAdmin ? adminNav : userNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const active = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        onClick={() => setMobileOpen(false)}
        className={cn(
          'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150',
          active
            ? 'bg-primary/10 text-primary glow-green'
            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
        )}
      >
        <item.icon className="size-4 shrink-0" />
        {item.label}
      </Link>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex h-screen w-64 flex-col border-r border-border bg-sidebar">
        <div className="flex items-center gap-3 border-b border-border px-5 py-5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
            <Music className="size-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-foreground">SpotifyHub</h1>
            <p className="text-xs text-muted-foreground">{isAdmin ? 'Admin Panel' : 'Dashboard'}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          {navItems.map((item) => <NavLink key={item.path} item={item} />)}
        </nav>
        <div className="border-t border-border px-3 py-4">
          <a
            href="https://spotifygold.mysellauth.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-all hover:brightness-110 active:scale-95"
          >
            <ShoppingBag className="size-4" />
            Shop Here!
          </a>
          <div className="mb-3 rounded-md bg-sidebar-accent px-3 py-2">
            <p className="truncate text-xs font-medium text-foreground">{currentUser?.email}</p>
            <p className="text-xs text-muted-foreground capitalize">{currentUser?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-border bg-sidebar px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <Music className="size-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground">SpotifyHub</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2 text-muted-foreground hover:bg-sidebar-accent"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={cn(
          'lg:hidden fixed top-0 left-0 z-50 h-full w-72 flex flex-col border-r border-border bg-sidebar transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
              <Music className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-foreground">SpotifyHub</h1>
              <p className="text-xs text-muted-foreground">{isAdmin ? 'Admin Panel' : 'Dashboard'}</p>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map((item) => <NavLink key={item.path} item={item} />)}
        </nav>
        <div className="border-t border-border px-3 py-4">
          <a
            href="https://spotifygold.mysellauth.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-all hover:brightness-110 active:scale-95"
          >
            <ShoppingBag className="size-4" />
            Shop Here!
          </a>
          <div className="mb-3 rounded-md bg-sidebar-accent px-3 py-2">
            <p className="truncate text-xs font-medium text-foreground">{currentUser?.email}</p>
            <p className="text-xs text-muted-foreground capitalize">{currentUser?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex border-t border-border bg-sidebar">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors',
                active ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className={cn('size-5', active && 'drop-shadow-[0_0_6px_hsl(var(--primary))]')} />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
