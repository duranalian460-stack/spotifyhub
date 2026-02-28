import { useAuthStore } from '@/stores/authStore';
import { useDataStore } from '@/stores/dataStore';
import { CooldownTimer } from '@/components/features/CooldownTimer';
import { KeySquare, Clock } from 'lucide-react';
import { formatDate, daysRemaining } from '@/lib/utils';
import emptyKeysImg from '@/assets/empty-keys.png';

export default function CooldownsPage() {
  const { currentUser } = useAuthStore();
  const { getActiveCooldowns, getStockForKey } = useDataStore();

  const cooldowns = currentUser ? getActiveCooldowns(currentUser.id) : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Cooldowns</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track active redemption cooldowns — 30 day period per key
        </p>
      </div>

      {cooldowns.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16 text-center">
          <img src={emptyKeysImg} alt="" className="mb-4 size-24 opacity-50" />
          <p className="text-sm font-medium text-foreground">No active cooldowns</p>
          <p className="mt-1 text-sm text-muted-foreground">Redeem a key to start a cooldown period</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cooldowns.map((key) => {
            const stock = key.stockId ? getStockForKey(key.stockId) : null;
            const days = key.cooldownEndsAt ? daysRemaining(key.cooldownEndsAt) : 0;
            return (
              <div
                key={key.id}
                className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/20"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <KeySquare className="size-4 text-primary" />
                    <span className="font-mono text-sm font-medium text-foreground">{key.code}</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    <Clock className="size-3" />
                    {days}d
                  </div>
                </div>

                {key.redeemedAt && key.cooldownEndsAt && (
                  <CooldownTimer redeemedAt={key.redeemedAt} cooldownEndsAt={key.cooldownEndsAt} />
                )}

                <div className="mt-4 flex flex-col gap-1 text-xs text-muted-foreground">
                  <span>Redeemed: {key.redeemedAt ? formatDate(key.redeemedAt) : '—'}</span>
                  <span>Expires: {key.cooldownEndsAt ? formatDate(key.cooldownEndsAt) : '—'}</span>
                  {stock && (
                    <span className="mt-1 truncate font-mono text-foreground/70">
                      {stock.email}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
