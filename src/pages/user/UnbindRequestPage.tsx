import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useDataStore } from '@/stores/dataStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RequestStatusBadge } from '@/components/features/RequestStatusBadge';
import { Unlink, Send, KeySquare } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function UnbindRequestPage() {
  const [selectedKeyId, setSelectedKeyId] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuthStore();
  const { getUserKeys, requestUnbind, getUserUnbindRequests } = useDataStore();
  const { toast } = useToast();

  const bindingKeys = currentUser
    ? getUserKeys(currentUser.id).filter((k) => k.status === 'BINDING')
    : [];
  const requests = currentUser ? getUserUnbindRequests(currentUser.id) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKeyId) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please select a key.' });
      return;
    }
    if (!reason.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please provide a reason.' });
      return;
    }
    if (!currentUser) return;
    setLoading(true);
    setTimeout(() => {
      const result = requestUnbind(currentUser.id, selectedKeyId, reason.trim());
      setLoading(false);
      if (result.success) {
        toast({ title: 'Request Submitted', description: result.message });
        setSelectedKeyId('');
        setReason('');
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.message });
      }
    }, 400);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Request Unbind</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Submit a request to unbind a key from its current stock allocation
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Unlink className="size-4 text-primary" />
              <h2 className="font-semibold text-foreground">New Request</h2>
            </div>

            {bindingKeys.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No bound keys available for unbinding.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm text-foreground">Select Key</Label>
                  <div className="space-y-2">
                    {bindingKeys.map((key) => (
                      <label
                        key={key.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                          selectedKeyId === key.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border bg-background hover:border-border/80'
                        }`}
                      >
                        <input
                          type="radio"
                          name="key"
                          value={key.id}
                          checked={selectedKeyId === key.id}
                          onChange={() => setSelectedKeyId(key.id)}
                          className="sr-only"
                        />
                        <KeySquare className="size-4 shrink-0 text-muted-foreground" />
                        <span className="font-mono text-sm text-foreground">{key.code}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason" className="text-sm text-foreground">Reason</Label>
                  <Textarea
                    id="reason"
                    placeholder="Why do you want to unbind this key?"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={3}
                    className="border-border bg-background text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  <Send className="mr-2 size-4" />
                  {loading ? 'Submitting…' : 'Submit Request'}
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="font-semibold text-foreground">Request History</h2>
            </div>
            {requests.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                No unbind requests yet.
              </div>
            ) : (
              <div className="divide-y divide-border">
                {requests.map((req) => (
                  <div key={req.id} className="px-6 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-sm text-foreground">{req.keyCode}</p>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                          {req.reason}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDate(req.createdAt)}
                        </p>
                      </div>
                      <RequestStatusBadge status={req.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
