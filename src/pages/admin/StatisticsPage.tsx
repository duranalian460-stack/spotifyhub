import { useDataStore } from '@/stores/dataStore';
import { StatCard } from '@/components/features/StatCard';
import { KeySquare, Database, Users, MessageSquare, TrendingUp, Package } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

export default function StatisticsPage() {
  const { keys, stock, unbindRequests } = useDataStore();
  const { users } = useAuthStore();

  const totalKeys = keys.length;
  const unusedKeys = keys.filter((k) => k.status === 'UNUSED').length;
  const bindingKeys = keys.filter((k) => k.status === 'BINDING').length;
  const reusableKeys = keys.filter((k) => k.status === 'REUSABLE').length;
  const totalStock = stock.length;
  const availableStock = stock.filter((s) => s.isAvailable).length;
  const assignedStock = stock.filter((s) => !s.isAvailable).length;
  const totalUsers = users.filter((u) => u.role === 'user').length;
  const pendingRequests = unbindRequests.filter((r) => r.status === 'pending').length;
  const approvedRequests = unbindRequests.filter((r) => r.status === 'approved').length;
  const rejectedRequests = unbindRequests.filter((r) => r.status === 'rejected').length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Statistics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Real-time overview of your SpotifyHub system</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Keys" value={totalKeys} icon={KeySquare} accent="green" subtitle={`${unusedKeys} unused`} />
        <StatCard label="Total Stock" value={totalStock} icon={Database} accent="blue" subtitle={`${availableStock} available`} />
        <StatCard label="Users" value={totalUsers} icon={Users} accent="amber" subtitle="Registered accounts" />
        <StatCard label="Pending Requests" value={pendingRequests} icon={MessageSquare} accent="red" subtitle={`${unbindRequests.length} total`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <TrendingUp className="size-4 text-primary" />
                Key Distribution
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <DistributionBar label="Unused" value={unusedKeys} total={totalKeys} color="bg-muted-foreground" />
                <DistributionBar label="Binding" value={bindingKeys} total={totalKeys} color="bg-primary" />
                <DistributionBar label="Reusable" value={reusableKeys} total={totalKeys} color="bg-amber-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <Package className="size-4 text-blue-400" />
                Stock & Requests
              </h2>
            </div>
            <div className="divide-y divide-border">
              <SummaryRow label="Available Stock" value={availableStock} accent="text-primary" />
              <SummaryRow label="Assigned Stock" value={assignedStock} accent="text-blue-400" />
              <SummaryRow label="Approved Unbinds" value={approvedRequests} accent="text-primary" />
              <SummaryRow label="Rejected Unbinds" value={rejectedRequests} accent="text-red-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DistributionBar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-medium tabular-nums text-foreground">{value} <span className="text-muted-foreground">({pct.toFixed(0)}%)</span></span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function SummaryRow({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="flex items-center justify-between px-6 py-3.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`font-mono text-sm font-semibold tabular-nums ${accent}`}>{value}</span>
    </div>
  );
}
