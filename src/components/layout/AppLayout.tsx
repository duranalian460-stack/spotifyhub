import { Outlet, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from './Sidebar';

export function AppLayout() {
  const { currentUser } = useAuthStore();

  if (!currentUser) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-grid-pattern scrollbar-thin">
        {/* top padding on mobile for the fixed top bar, bottom padding for bottom nav */}
        <div className="p-4 pt-16 pb-24 lg:p-8 lg:pt-8 lg:pb-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
