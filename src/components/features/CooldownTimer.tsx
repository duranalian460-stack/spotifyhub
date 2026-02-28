import { daysRemaining, cooldownProgress } from '@/lib/utils';

interface CooldownTimerProps {
  redeemedAt: string;
  cooldownEndsAt: string;
}

export function CooldownTimer({ redeemedAt, cooldownEndsAt }: CooldownTimerProps) {
  const days = daysRemaining(cooldownEndsAt);
  const progress = cooldownProgress(redeemedAt, cooldownEndsAt);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Cooldown</span>
        <span className="font-mono font-medium text-primary">{days}d remaining</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
