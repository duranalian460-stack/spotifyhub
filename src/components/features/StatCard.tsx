import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: 'green' | 'amber' | 'blue' | 'red';
  subtitle?: string;
}

const accentMap = {
  green: 'bg-primary/10 text-primary border-primary/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  red: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const iconAccentMap = {
  green: 'bg-primary/15 text-primary',
  amber: 'bg-amber-500/15 text-amber-400',
  blue: 'bg-blue-500/15 text-blue-400',
  red: 'bg-red-500/15 text-red-400',
};

export function StatCard({ label, value, icon: Icon, accent = 'green', subtitle }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border p-5 transition-all duration-200 hover:shadow-lg',
        accentMap[accent]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className={cn('flex size-10 items-center justify-center rounded-lg', iconAccentMap[accent])}>
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}
