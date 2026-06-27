import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutGrid, Users, FileText, Cpu, ShieldAlert, History, UserCog, Settings, X, ArrowLeftRight, Droplet } from "lucide-react";

const navItems: ReadonlyArray<{ to: string; label: string; icon: typeof LayoutGrid; exact?: boolean }> = [
  { to: "/admin", label: "Dashboard", icon: LayoutGrid, exact: true },
  { to: "/admin/patients", label: "Patients", icon: Users },
  { to: "/admin/reports", label: "Uploaded Reports", icon: FileText },
  { to: "/admin/ocr-logs", label: "OCR Processing Logs", icon: Cpu },
  { to: "/admin/audit-logs", label: "Audit Logs", icon: ShieldAlert },
  { to: "/admin/report-history", label: "Report History", icon: History },
  { to: "/admin/users", label: "User Management", icon: UserCog },
  { to: "/admin/settings", label: "System Settings", icon: Settings },
];

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-foreground/30 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-sidebar border-r border-border px-5 py-6 transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-brand shadow-md">
              <Droplet className="h-5 w-5 text-white" fill="white" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-lg leading-tight text-primary-deep">HemaCare</div>
              <div className="text-[10px] font-semibold tracking-[0.15em] text-muted-foreground">ADMIN PORTAL</div>
            </div>
          </div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent lg:hidden" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col gap-1.5">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to as "/admin"}
                onClick={onClose}
                className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                    : "text-sidebar-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <ArrowLeftRight className="h-4 w-4" />
            Switch to Patient Portal
          </Link>
        </div>
      </aside>
    </>
  );
}
