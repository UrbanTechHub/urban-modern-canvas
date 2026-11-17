import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

function Wordmark() {
  return (
    <Link to="/" aria-label="UrbanTechHub home" className="inline-flex shrink-0 items-center gap-2.5">
      <span aria-hidden="true" className="size-5 shrink-0 rounded-sm bg-primary [clip-path:polygon(0_0,100%_0,100%_55%,0_100%)]" />
      <span className="font-display text-lg uppercase leading-none md:text-xl">Urban<span className="text-primary">Tech</span>Hub</span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "Services", to: "/services" as const },
    { label: "Portfolio", to: "/portfolio" as const },
    { label: "About", to: "/about" as const },
    { label: "Contact", to: "/contact" as const },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8 lg:px-12">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link key={link.to} to={link.to} activeProps={{ className: "text-primary" }} className="text-sm text-muted-foreground transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink variant="kinetic" size="kinetic" className="hidden md:inline-flex" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">
          Start a project <ArrowRight aria-hidden="true" className="-rotate-45" />
        </ButtonLink>
        <Button variant="kineticMenu" size="icon" className="md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-3 md:hidden">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-border py-4 text-base font-medium last:border-b-0">
              {link.label}<ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
        <Wordmark />
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/services" className="transition-colors hover:text-primary">Services</Link>
          <Link to="/portfolio" className="transition-colors hover:text-primary">Portfolio</Link>
          <Link to="/about" className="transition-colors hover:text-primary">About</Link>
          <Link to="/contact" className="transition-colors hover:text-primary">Contact</Link>
        </nav>
        <span className="font-mono text-[11px] text-muted-foreground">© {new Date().getFullYear()} · Lagos, Nigeria</span>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}