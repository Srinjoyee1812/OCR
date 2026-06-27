import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminUsers } from "@/data/adminMockData";
import { UserPlus } from "lucide-react";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "User Management — Admin" }] }),
  component: UsersPage,
});

function UsersPage() {
  return (
    <AdminShell title="User Management">
      <div className="card-soft p-6 md:p-8">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="text-xl font-bold">Users & Roles</h3>
            <p className="text-sm text-muted-foreground">{adminUsers.length} users</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl gradient-brand text-white px-4 py-2 text-sm font-semibold shadow-md hover:opacity-90 transition-opacity">
            <UserPlus className="h-4 w-4" /> New User
          </button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="text-xs font-bold tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left px-2 py-3">USER ID</th>
                <th className="text-left px-2 py-3">NAME</th>
                <th className="text-left px-2 py-3">EMAIL</th>
                <th className="text-left px-2 py-3">ROLE</th>
                <th className="text-left px-2 py-3">STATUS</th>
                <th className="text-left px-2 py-3">LAST ACTIVE</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-2 py-4 text-sm font-mono text-muted-foreground">{u.id}</td>
                  <td className="px-2 py-4 text-sm font-semibold">{u.name}</td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{u.email}</td>
                  <td className="px-2 py-4 text-sm">{u.role}</td>
                  <td className="px-2 py-4"><StatusBadge status={u.status} /></td>
                  <td className="px-2 py-4 text-sm text-muted-foreground">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
