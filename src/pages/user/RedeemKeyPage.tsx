import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useDataStore } from '@/stores/dataStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Key, CheckCircle, Copy, Mail, Lock, ShieldAlert } from 'lucide-react';

export default function RedeemKeyPage() {
  const [keyCode, setKeyCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    email: string;
    password: string;
  } | null>(null);
  const { currentUser } = useAuthStore();
  const { redeemKey } = useDataStore();
  const { toast } = useToast();

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyCode.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter a key code.' });
      return;
    }
    if (!currentUser) return;
    setLoading(true);
    setTimeout(() => {
      const res = redeemKey(currentUser.id, keyCode);
      setLoading(false);
      if (res.success && res.stockEmail && res.stockPassword) {
        setResult({ email: res.stockEmail, password: res.stockPassword });
        setKeyCode('');
        toast({ title: 'Key Redeemed', description: 'Your subscription credentials are ready.' });
      } else {
        toast({ variant: 'destructive', title: 'Redemption Failed', description: res.message });
      }
    }, 600);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied', description: `${label} copied to clipboard.` });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Redeem Key</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your SpotifyHub key code to activate your subscription
        </p>
      </div>

      {/* Prominent Warranty Disclaimer */}
      <div className="mb-6 rounded-xl border-2 border-red-500/60 bg-red-500/10 p-4 shadow-lg shadow-red-500/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-red-500/20">
            <ShieldAlert className="size-4 text-red-400" />
          </div>
          <h3 className="font-bold text-red-400 uppercase tracking-wide text-sm">⚠ Warranty Disclaimer</h3>
        </div>
        <p className="text-sm text-red-300/90 leading-relaxed pl-11">
          Changing or modifying the provided credentials (email or password) while the key is in your possession will <span className="font-bold text-red-300 underline">immediately void your warranty</span>. We are not liable for any loss of access resulting from unauthorized credential changes.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <form onSubmit={handleRedeem} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="keycode" className="text-sm text-foreground">Key Code</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="keycode"
                    placeholder="SH-XXXX-XXXX-XXXX"
                    value={keyCode}
                    onChange={(e) => setKeyCode(e.target.value.toUpperCase())}
                    className="border-border bg-background pl-10 font-mono text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Format: SH-XXXX-XXXX-XXXX</p>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Redeeming…' : 'Redeem Key'}
              </Button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          {result ? (
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 glow-green">
              <div className="mb-4 flex items-center gap-2">
                <CheckCircle className="size-5 text-primary" />
                <h3 className="font-semibold text-primary">Credentials Ready</h3>
              </div>
              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Mail className="size-3" />
                    Email
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-sm text-foreground">{result.email}</span>
                    <button
                      onClick={() => handleCopy(result.email, 'Email')}
                      className="shrink-0 text-muted-foreground hover:text-primary"
                      aria-label="Copy email"
                    >
                      <Copy className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Lock className="size-3" />
                    Password
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-sm text-foreground">{result.password}</span>
                    <button
                      onClick={() => handleCopy(result.password, 'Password')}
                      className="shrink-0 text-muted-foreground hover:text-primary"
                      aria-label="Copy password"
                    >
                      <Copy className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-6 text-center">
              <Key className="mb-3 size-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                Enter a valid key code to see your subscription credentials
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
