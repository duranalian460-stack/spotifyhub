import { useAuthStore } from '@/stores/authStore';
import { useDataStore } from '@/stores/dataStore';
import { useToast } from '@/hooks/use-toast';
import { KeyStatusBadge } from '@/components/features/KeyStatusBadge';
import { Copy, KeySquare, Mail, Lock } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import emptyKeysImg from '@/assets/empty-keys.png';

export default function MyKeysPage() {
  const { currentUser } = useAuthStore();
  const { getUserKeys, getStockForKey } = useDataStore();
  const { toast } = useToast();

  const keys = currentUser ? getUserKeys(currentUser.id) : [];

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied', description: `${label} copied to clipboard.` });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">My Keys</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your redeemed keys and subscription credentials
        </p>
      </div>

      {keys.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16 text-center">
          <img src={emptyKeysImg} alt="" className="mb-4 size-24 opacity-50" />
          <p className="text-sm font-medium text-foreground">No keys yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Redeem a key to see your subscriptions here</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {keys.map((key) => {
            const stock = key.stockId ? getStockForKey(key.stockId) : null;
            return (
              <div
                key={key.id}
                className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/20 hover:shadow-lg"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <KeySquare className="size-4 text-primary" />
                    <span className="font-mono text-sm font-medium text-foreground">{key.code}</span>
                  </div>
                  <KeyStatusBadge status={key.status} />
                </div>

                {stock && key.status === 'BINDING' && (
                  <div className="mb-4 space-y-2 rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Mail className="size-3" />
                        <span>{stock.email}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(stock.email, 'Email')}
                        className="text-muted-foreground hover:text-primary"
                        aria-label="Copy email"
                      >
                        <Copy className="size-3" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Lock className="size-3" />
                        <span className="font-mono">{stock.password}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(stock.password, 'Password')}
                        className="text-muted-foreground hover:text-primary"
                        aria-label="Copy password"
                      >
                        <Copy className="size-3" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Redeemed {key.redeemedAt ? formatDate(key.redeemedAt) : '—'}</span>
                  {key.status === 'REUSABLE' && (
                    <span className="font-medium text-amber-400">Ready to redeem</span>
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
