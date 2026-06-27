import { useState, type ReactNode } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { TopNavbar } from "../TopNavbar";
import { Footer } from "../Footer";

interface AdminShellProps {
  title: string;
  children: ReactNode;
}

export function AdminShell({ title, children }: AdminShellProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopNavbar title={title} onMenuClick={() => setOpen(true)} />
        <main className="flex-1 px-6 md:px-10 pb-10">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
