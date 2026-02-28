import { useState } from 'react';
import { useDataStore } from '@/stores/dataStore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Database, Plus, Trash2, Search, CheckCircle, XCircle } from 'lucide-react';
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

export default function StockManagementPage() {
  const [entries, setEntries] = useState('');
  const [search, setSearch] = useState('');
  const { stock, addStock, deleteStock } = useDataStore();
  const { toast } = useToast();

  const handleAdd = () => {
    if (!entries.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter stock entries.' });
      return;
    }
    const result = addStock(entries);
    if (result.success) {
      toast({ title: 'Stock Added', description: result.message });
      setEntries('');
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
  };

  const handleDelete = (stockId: string) => {
    deleteStock(stockId);
    toast({ title: 'Deleted', description: 'Stock item removed.' });
  };

  const filtered = stock.filter((s) =>
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Stock Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">Add Spotify accounts and manage stock inventory</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
              <Plus className="size-4 text-blue-400" />
              Add Stock
            </h2>
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm text-foreground">Accounts (email:password)</Label>
                <Textarea
                  placeholder={"user1@email.com:password1\nuser2@email.com:password2"}
                  value={entries}
                  onChange={(e) => setEntries(e.target.value)}
                  rows={6}
                  className="border-border bg-background font-mono text-sm text-foreground placeholder:text-muted-foreground"
                />
                <p className="text-xs text-muted-foreground">One account per line, format: email:password</p>
              </div>
              <Button onClick={handleAdd} className="w-full">
                Add Stock
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex flex-col gap-3 border-b border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <Database className="size-4 text-blue-400" />
                Stock Inventory
                <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{stock.length}</span>
              </h2>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by email…"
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
                    <th className="px-6 py-3 font-medium">Email</th>
                    <th className="px-6 py-3 font-medium">Password</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="hidden px-6 py-3 font-medium lg:table-cell">Created</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-muted/30">
                      <td className="max-w-[180px] truncate px-6 py-3 font-mono text-sm text-foreground">{item.email}</td>
                      <td className="max-w-[140px] truncate px-6 py-3 font-mono text-sm text-muted-foreground">{item.password}</td>
                      <td className="px-6 py-3">
                        {item.isAvailable ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                            <CheckCircle className="size-3" /> Available
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400">
                            <XCircle className="size-3" /> Assigned
                          </span>
                        )}
                      </td>
                      <td className="hidden px-6 py-3 text-sm text-muted-foreground lg:table-cell">{formatDate(item.createdAt)}</td>
                      <td className="px-6 py-3">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="text-muted-foreground transition-colors hover:text-destructive" aria-label="Delete stock">
                              <Trash2 className="size-4" />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Stock</AlertDialogTitle>
                              <AlertDialogDescription>
                                Remove <span className="font-mono font-medium">{item.email}</span> from stock inventory?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(item.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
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
                        No stock items found.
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
