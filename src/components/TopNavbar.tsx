import { Bell, Menu } from "lucide-react";
import { ProfileDropdown } from "./ProfileDropdown";

interface TopNavbarProps {
  title: string;
  onMenuClick: () => void;
}

export function TopNavbar({ title, onMenuClick }: TopNavbarProps) {
  return (
    <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-6 py-5 md:px-10">
      <button
        onClick={onMenuClick}
        className="grid h-10 w-10 place-items-center rounded-lg hover:bg-accent lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <h1 className="truncate text-2xl md:text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <div className="flex items-center gap-3 shrink-0">
        <button className="grid h-10 w-10 place-items-center rounded-full bg-muted hover:bg-accent transition-colors" aria-label="Notifications">
          <Bell className="h-5 w-5 text-muted-foreground" />
        </button>
        <ProfileDropdown />
      </div>
    </header>
  );
}
