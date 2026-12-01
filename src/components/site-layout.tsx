import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

function Wordmark() {
  return (
    <Link to="/" aria-label="UrbanTechHub home" className="inline-flex shrink-0 items-center gap-2.5">
      <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-primary" />
      <span className="font-display text-base font-semibold uppercase leading-none sm:text-lg">Urban<span className="text-primary">Tech</span>Hub</span>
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
    <header className="sticky top-0 z-50 border-b border-background/10 bg-foreground text-background">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8 lg:px-12">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.to} to={link.to} activeProps={{ className: "text-primary" }} className="text-sm font-medium text-background/70 transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink variant="kinetic" size="kinetic" className="hidden md:inline-flex" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">
          Start a project <ArrowRight aria-hidden="true" />
        </ButtonLink>
        <Button variant="kineticMenu" size="icon" className="md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-background/10 bg-foreground px-5 py-3 text-background md:hidden">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-background/10 py-4 text-base font-medium last:border-b-0">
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
    <footer className="border-t border-background/10 bg-foreground py-10 text-background md:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
        <div className="flex flex-col gap-2"><Wordmark /><span className="text-sm text-background/65">Digital solutions, built around your next move.</span></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-background/70">
          <Link to="/services" className="transition-colors hover:text-background">Services</Link>
          <Link to="/portfolio" className="transition-colors hover:text-background">Portfolio</Link>
          <Link to="/about" className="transition-colors hover:text-background">About</Link>
          <Link to="/contact" className="transition-colors hover:text-background">Contact</Link>
        </nav>
        <span className="text-sm text-background/65">© {new Date().getFullYear()} · Lagos, Nigeria</span>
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