import { useDataStore } from '@/stores/dataStore';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { RequestStatusBadge } from '@/components/features/RequestStatusBadge';
import { MessageSquare, Check, X } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function UnbindRequestsPage() {
  const { unbindRequests, approveUnbind, rejectUnbind } = useDataStore();
  const { users } = useAuthStore();
  const { toast } = useToast();

  const pending = unbindRequests.filter((r) => r.status === 'pending');
  const resolved = unbindRequests.filter((r) => r.status !== 'pending');

  const getUserEmail = (userId: string) =>
    users.find((u) => u.id === userId)?.email ?? 'Unknown';

  const handleApprove = (id: string) => {
    approveUnbind(id);
    toast({ title: 'Approved', description: 'Unbind request approved. Key is now reusable.' });
  };

  const handleReject = (id: string) => {
    rejectUnbind(id);
    toast({ title: 'Rejected', description: 'Unbind request rejected.' });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Unbind Requests</h1>
        <p className="mt-1 text-sm text-muted-foreground">Review and manage key unbind requests from users</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <MessageSquare className="size-4 text-amber-400" />
                Pending Requests
                {pending.length > 0 && (
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-400">
                    {pending.length}
                  </span>
                )}
              </h2>
            </div>

            {pending.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No pending unbind requests.
              </div>
            ) : (
              <div className="divide-y divide-border">
                {pending.map((req) => (
                  <div key={req.id} className="px-6 py-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-3">
                          <span className="font-mono text-sm font-medium text-foreground">{req.keyCode}</span>
                          <RequestStatusBadge status={req.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          From: <span className="text-foreground">{getUserEmail(req.userId)}</span>
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">{req.reason}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{formatDate(req.createdAt)}</p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleApprove(req.id)}
                          className="h-8 gap-1.5"
                        >
                          <Check className="size-3.5" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(req.id)}
                          className="h-8 gap-1.5 border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                        >
                          <X className="size-3.5" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="font-semibold text-foreground">Resolved</h2>
            </div>
            {resolved.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No resolved requests.
              </div>
            ) : (
              <div className="max-h-[460px] divide-y divide-border overflow-y-auto scrollbar-thin">
                {resolved.map((req) => (
                  <div key={req.id} className="px-6 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-sm text-foreground">{req.keyCode}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {getUserEmail(req.userId)} · {formatDate(req.createdAt)}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{req.reason}</p>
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
