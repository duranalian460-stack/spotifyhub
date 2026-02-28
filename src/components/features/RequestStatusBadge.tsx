import type { UnbindRequestStatus } from '@/types';
import { cn } from '@/lib/utils';

const config: Record<UnbindRequestStatus, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
  approved: {
    label: 'Approved',
    className: 'bg-primary/10 text-primary border-primary/30',
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-red-500/10 text-red-400 border-red-500/30',
  },
};

export function RequestStatusBadge({ status }: { status: UnbindRequestStatus }) {
  const c = config[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        c.className
      )}
    >
      {c.label}
    </span>
  );
}
