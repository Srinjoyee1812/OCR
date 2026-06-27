import { Share2, Mail } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-10 rounded-2xl bg-secondary p-8 md:p-10">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo showSubtitle={false} />
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            HemaCare is a registered digital health platform. We use advanced AI to help you understand your blood metrics, though results should always be reviewed with your primary care provider.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-muted-foreground">RESOURCES</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Support Center</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-muted-foreground">LEGAL</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Medical Disclaimer</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-muted-foreground">CONNECT</p>
          <div className="mt-4 flex gap-3">
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full bg-card hover:bg-accent transition-colors"><Share2 className="h-4 w-4" /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full bg-card hover:bg-accent transition-colors"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">© 2024 HemaCare Digital Systems. All rights reserved.</p>
    </footer>
  );
}
