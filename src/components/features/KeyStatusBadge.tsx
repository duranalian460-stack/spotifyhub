import type { KeyStatus } from '@/types';
import { cn } from '@/lib/utils';

const statusConfig: Record<KeyStatus, { label: string; className: string }> = {
  UNUSED: {
    label: 'Unused',
    className: 'bg-muted text-muted-foreground border-border',
  },
  BINDING: {
    label: 'Binding',
    className: 'bg-primary/10 text-primary border-primary/30',
  },
  REUSABLE: {
    label: 'Reusable',
    className: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
};

export function KeyStatusBadge({ status }: { status: KeyStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
