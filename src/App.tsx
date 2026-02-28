import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/stores/authStore';

const LoginPage = lazy(() => import('@/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const RedeemKeyPage = lazy(() => import('@/pages/user/RedeemKeyPage'));
const MyKeysPage = lazy(() => import('@/pages/user/MyKeysPage'));
const CooldownsPage = lazy(() => import('@/pages/user/CooldownsPage'));
const UnbindRequestPage = lazy(() => import('@/pages/user/UnbindRequestPage'));
const StatisticsPage = lazy(() => import('@/pages/admin/StatisticsPage'));
const KeyManagementPage = lazy(() => import('@/pages/admin/KeyManagementPage'));
const StockManagementPage = lazy(() => import('@/pages/admin/StockManagementPage'));
const UnbindRequestsPage = lazy(() => import('@/pages/admin/UnbindRequestsPage'));

function LoadingFallback() {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </div>
  );
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuthStore();
  if (currentUser?.role !== 'admin') return <Navigate to="/dashboard/redeem" replace />;
  return <>{children}</>;
}

function UserGuard({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuthStore();
  if (currentUser?.role === 'admin') return <Navigate to="/admin/statistics" replace />;
  return <>{children}</>;
}

function RootRedirect() {
  const { currentUser } = useAuthStore();
  if (!currentUser) return <Navigate to="/login" replace />;
  return currentUser.role === 'admin'
    ? <Navigate to="/admin/statistics" replace />
    : <Navigate to="/dashboard/redeem" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<AppLayout />}>
            <Route path="/dashboard/redeem" element={<UserGuard><RedeemKeyPage /></UserGuard>} />
            <Route path="/dashboard/my-keys" element={<UserGuard><MyKeysPage /></UserGuard>} />
            <Route path="/dashboard/cooldowns" element={<UserGuard><CooldownsPage /></UserGuard>} />
            <Route path="/dashboard/unbind" element={<UserGuard><UnbindRequestPage /></UserGuard>} />

            <Route path="/admin/statistics" element={<AdminGuard><StatisticsPage /></AdminGuard>} />
            <Route path="/admin/keys" element={<AdminGuard><KeyManagementPage /></AdminGuard>} />
            <Route path="/admin/stock" element={<AdminGuard><StockManagementPage /></AdminGuard>} />
            <Route path="/admin/unbind-requests" element={<AdminGuard><UnbindRequestsPage /></AdminGuard>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Toaster />
    </BrowserRouter>
  );
}
