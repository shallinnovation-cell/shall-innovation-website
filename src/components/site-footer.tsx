import { Link } from "@tanstack/react-router";
import { Wrench, Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-gradient text-primary-foreground">
              <Wrench className="h-5 w-5" />
            </span>
            <span className="text-base font-bold text-foreground">Shall Innovation</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Trusted building maintenance across electrical, plumbing, HVAC, painting, cleaning and general repairs — keeping your property safe, efficient and beautifully maintained.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">www.shallinnovation.com</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-smooth">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-smooth">About</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-smooth">Services</Link></li>
            <li><Link to="/projects" className="hover:text-primary transition-smooth">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-smooth">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-primary shrink-0" /> 8087847465 / 0612 4493906</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-primary shrink-0" /> shallinnovation@gmail.com</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary shrink-0" /> 128 Maintenance Ave, Suite 400</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Shall Innovation. All rights reserved.</p>
          <p>Building maintenance you can rely on.</p>
        </div>
      </div>
    </footer>
  );
}