import { Droplet } from "lucide-react";

interface LogoProps {
  showSubtitle?: boolean;
}

export function Logo({ showSubtitle = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-brand shadow-md">
        <Droplet className="h-5 w-5 text-white" fill="white" />
      </div>
      <div className="min-w-0">
        <div className="font-bold text-lg leading-tight text-primary-deep">HemaCare</div>
        {showSubtitle && (
          <div className="text-[10px] font-semibold tracking-[0.15em] text-muted-foreground">
            PATIENT PORTAL
          </div>
        )}
      </div>
    </div>
  );
}
