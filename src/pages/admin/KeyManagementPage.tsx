import { useState } from 'react';
import { useDataStore } from '@/stores/dataStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyStatusBadge } from '@/components/features/KeyStatusBadge';
import { useAuthStore } from '@/stores/authStore';
import { Plus, Trash2, Copy, Search, KeySquare } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function KeyManagementPage() {
  const [count, setCount] = useState('5');
  const [search, setSearch] = useState('');
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([]);
  const { keys, generateKeys, deleteKey } = useDataStore();
  const { users } = useAuthStore();
  const { toast } = useToast();

  const handleGenerate = () => {
    const num = parseInt(count);
    if (isNaN(num) || num < 1 || num > 100) {
      toast({ variant: 'destructive', title: 'Error', description: 'Enter a number between 1 and 100.' });
      return;
    }
    const codes = generateKeys(num);
    setGeneratedCodes(codes);
    toast({ title: 'Keys Generated', description: `${num} key(s) created successfully.` });
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(generatedCodes.join('\n'));
    toast({ title: 'Copied', description: 'All generated keys copied to clipboard.' });
  };

  const handleDelete = (keyId: string) => {
    deleteKey(keyId);
    toast({ title: 'Deleted', description: 'Key has been removed.' });
  };

  const getUserEmail = (userId: string | null) => {
    if (!userId) return '—';
    return users.find((u) => u.id === userId)?.email ?? 'Unknown';
  };

  const filtered = keys.filter((k) =>
    k.code.toLowerCase().includes(search.toLowerCase()) ||
    k.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Key Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">Generate, view, and manage subscription keys</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
              <Plus className="size-4 text-primary" />
              Generate Keys
            </h2>
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm text-foreground">Number of Keys</Label>
                <Input
                  type="number"
                  min={1}
                  max={100}
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  className="border-border bg-background font-mono text-foreground"
                />
              </div>
              <Button onClick={handleGenerate} className="w-full">
                Generate
              </Button>
            </div>

            {generatedCodes.length > 0 && (
              <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary">
                    {generatedCodes.length} key(s) generated
                  </span>
                  <button onClick={handleCopyAll} className="text-xs text-primary hover:underline" aria-label="Copy all keys">
                    <Copy className="inline size-3 mr-1" />Copy All
                  </button>
                </div>
                <div className="max-h-48 space-y-1 overflow-y-auto scrollbar-thin">
                  {generatedCodes.map((code) => (
                    <p key={code} className="font-mono text-xs text-foreground">{code}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex flex-col gap-3 border-b border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <KeySquare className="size-4 text-primary" />
                All Keys
                <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{keys.length}</span>
              </h2>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search keys…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border-border bg-background pl-9 text-sm text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div className="max-h-[520px] overflow-y-auto scrollbar-thin">
              <table className="w-full">
                <thead className="sticky top-0 bg-card">
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Code</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="hidden px-6 py-3 font-medium md:table-cell">Redeemed By</th>
                    <th className="hidden px-6 py-3 font-medium lg:table-cell">Created</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((key) => (
                    <tr key={key.id} className="transition-colors hover:bg-muted/30">
                      <td className="whitespace-nowrap px-6 py-3 font-mono text-sm text-foreground">{key.code}</td>
                      <td className="px-6 py-3"><KeyStatusBadge status={key.status} /></td>
                      <td className="hidden px-6 py-3 text-sm text-muted-foreground md:table-cell">{getUserEmail(key.redeemedBy)}</td>
                      <td className="hidden px-6 py-3 text-sm text-muted-foreground lg:table-cell">{formatDate(key.createdAt)}</td>
                      <td className="px-6 py-3">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="text-muted-foreground transition-colors hover:text-destructive" aria-label="Delete key">
                              <Trash2 className="size-4" />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Key</AlertDialogTitle>
                              <AlertDialogDescription>
                                Permanently delete key <span className="font-mono font-medium">{key.code}</span>? If bound, the associated stock will be freed.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(key.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-sm text-muted-foreground">
                        No keys found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
