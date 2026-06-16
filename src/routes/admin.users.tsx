import { createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { loadUsers, saveUsers, useLocal } from "@/lib/admin-store";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users")({ component: AdminUsers });

function AdminUsers() {
  const [users, setUsers] = useLocal(loadUsers, saveUsers);
  return (
    <div className="space-y-6">
      <header><h1 className="text-3xl font-display font-bold">Users</h1><p className="text-sm text-muted-foreground">{users.length} accounts</p></header>
      <div className="glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-background/30">
              <tr><th className="py-3 px-4">User</th><th>Email</th><th>Role</th><th>Orders</th><th>Joined</th><th className="text-right pr-4">Actions</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-border/40">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-background text-sm font-bold">{u.name[0]}</div>
                      <div className="font-medium">{u.name}</div>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <select value={u.role} onChange={(e) => { setUsers((p) => p.map((x) => x.id === u.id ? { ...x, role: e.target.value as any } : x)); toast.success("Role updated"); }} className="glass rounded-lg px-2 py-1 text-xs bg-transparent outline-none">
                      <option value="user" className="bg-background">user</option>
                      <option value="admin" className="bg-background">admin</option>
                    </select>
                  </td>
                  <td>{u.orders}</td>
                  <td>{u.joined}</td>
                  <td className="text-right pr-4">
                    <button onClick={() => { if (!confirm("Delete user?")) return; setUsers((p) => p.filter((x) => x.id !== u.id)); toast.success("User deleted"); }} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
