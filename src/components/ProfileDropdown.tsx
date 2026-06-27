import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, User, Settings, LogOut } from "lucide-react";

export function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-border bg-card pl-1 pr-3 py-1 hover:shadow-md transition-shadow"
      >
        <div className="h-8 w-8 rounded-full gradient-brand grid place-items-center text-white font-bold text-sm">
          AR
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl border border-border bg-popover shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-2">
          <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent">
            <User className="h-4 w-4" /> Profile
          </Link>
          <Link to="/settings" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent">
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <div className="my-1 border-t border-border" />
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-destructive hover:bg-accent">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
