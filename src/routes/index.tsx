import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import infrastructure from "@/assets/urban-tech-infrastructure.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UrbanTechHub — Digital solutions built to move you forward" },
      { name: "description", content: "UrbanTechHub is a Nigerian digital solutions partner for web development, mobile apps, cloud setup, digital marketing and cybersecurity." },
      { property: "og:title", content: "UrbanTechHub — Digital solutions built to move you forward" },
      { property: "og:description", content: "Web, mobile, cloud, marketing and security for ambitious businesses. Build what's next with UrbanTechHub." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { number: "01", name: "Web development", description: "Websites and platforms made to perform, adapt and grow." },
  { number: "02", name: "Mobile apps", description: "Thoughtful mobile experiences for the people you serve." },
  { number: "03", name: "Cloud setup", description: "Infrastructure that helps your business stay ready for what's next." },
  { number: "04", name: "Digital marketing", description: "Sharper digital strategies to reach the right audience." },
  { number: "05", name: "Cybersecurity", description: "Security-minded solutions to protect your digital presence." },
];

const pillars = [
  { marker: "(a)", title: "Partner", description: "One team across your digital journey." },
  { marker: "(b)", title: "Precise", description: "Made around the problem at hand." },
  { marker: "(c)", title: "Secure", description: "Built with protection in mind." },
];

function Wordmark() {
  return (
    <a href="#top" aria-label="UrbanTechHub home" className="inline-flex shrink-0 items-center gap-2.5">
      <span aria-hidden="true" className="size-5 shrink-0 rounded-sm bg-primary [clip-path:polygon(0_0,100%_0,100%_55%,0_100%)]" />
      <span className="font-display text-lg uppercase leading-none md:text-xl">Urban<span className="text-primary">Tech</span>Hub</span>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8 lg:px-12">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">Capabilities</a>
            <a href="#approach" className="text-sm text-muted-foreground transition-colors hover:text-primary">Approach</a>
            <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">Contact</a>
          </nav>
          <Button asChild variant="kinetic" size="kinetic" className="hidden md:inline-flex">
            <a href="#contact">Start a project <ArrowUpRightIcon /></a>
          </Button>
          <Button variant="kineticMenu" size="icon" className="md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-3 md:hidden">
            {[ ["Capabilities", "#services"], ["Approach", "#approach"], ["Contact", "#contact"] ].map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu} className="flex items-center justify-between border-b border-border py-4 text-base font-medium last:border-b-0">{label}<ArrowDownRight className="size-4 text-primary" aria-hidden="true" /></a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <img src={infrastructure} alt="Precision-connected server infrastructure with green-lit cables" width={1536} height={1024} fetchPriority="high" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] opacity-45 md:object-center md:opacity-75" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_92%,transparent)_45%,color-mix(in_oklab,var(--background)_20%,transparent)_100%)] max-md:bg-[linear-gradient(180deg,var(--background)_0%,color-mix(in_oklab,var(--background)_85%,transparent)_55%,color-mix(in_oklab,var(--background)_45%,transparent)_100%)]" />
          <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col justify-center px-5 pb-20 pt-16 md:min-h-[690px] md:px-8 md:py-24 lg:px-12">
            <p className="animate-rise flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase text-primary md:text-xs">
              <span className="size-1.5 rounded-full bg-primary animate-blink" aria-hidden="true" />
              Nigeria · Built for what&apos;s next
            </p>
            <h1 className="animate-rise mt-6 max-w-[10ch] font-display text-[clamp(3.55rem,6.2vw,7.2rem)] uppercase leading-[.91] md:mt-8" style={{ animationDelay: "80ms" }}>
              Digital that <span className="text-primary">moves</span> you forward<span className="text-primary">.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-[39ch] text-[15px] leading-relaxed text-muted-foreground md:max-w-[47ch] md:text-lg" style={{ animationDelay: "160ms" }}>
              Web, mobile, cloud, marketing and security. Everything you need to build a stronger digital future, with one team in your corner.
            </p>
            <div className="animate-rise mt-8 flex max-w-[420px] flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <Button asChild variant="kinetic" size="kinetic" className="justify-between sm:min-w-[190px]">
                <a href="#contact">Start a project <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild variant="kineticOutline" size="kinetic" className="sm:min-w-[190px]">
                <a href="#services">See our capabilities</a>
              </Button>
            </div>
          </div>
          <div className="absolute bottom-5 right-5 hidden items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground md:flex lg:right-12"><span className="h-px w-8 bg-primary" /> Digital solutions / 001</div>
        </section>

        <div aria-label="Our services" className="overflow-hidden border-b border-border bg-primary py-3 text-primary-foreground">
          <div className="flex w-max animate-drift items-center gap-8 whitespace-nowrap font-display text-base uppercase md:text-lg" aria-hidden="true">
            {[0, 1, 2, 3].map((item) => <span key={item}>Web development&nbsp; ✦ &nbsp;Mobile apps&nbsp; ✦ &nbsp;Cloud setup&nbsp; ✦ &nbsp;Digital marketing&nbsp; ✦ &nbsp;Cybersecurity&nbsp; ✦</span>)}
          </div>
        </div>

        <section id="services" className="scroll-mt-16 border-b border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mb-9 flex items-end justify-between gap-4 md:mb-14">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase text-primary">What we do</p>
                <h2 className="font-display text-4xl uppercase leading-none md:text-6xl">Capabilities</h2>
              </div>
              <span className="pb-1 font-mono text-[11px] text-primary">(01—05)</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              {services.map((service) => (
                <article key={service.number} className="group relative flex min-h-[142px] flex-col justify-between overflow-hidden rounded-lg border border-border bg-card p-5 transition-colors duration-200 hover:border-primary/50 md:min-h-[250px] md:p-6">
                  <span className="absolute inset-y-0 left-0 w-1 bg-primary/70" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted-foreground">{service.number} / 05</span>
                  <div>
                    <h3 className="text-base font-semibold transition-colors duration-200 group-hover:text-primary md:text-lg">{service.name}</h3>
                    <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-16 border-b border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mb-9 flex items-end justify-between gap-4 md:mb-14">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase text-primary">How we think</p>
                <h2 className="font-display text-4xl uppercase leading-none md:text-6xl">Built with intent</h2>
              </div>
              <span className="hidden font-mono text-[11px] text-primary sm:block">(THE APPROACH)</span>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              {pillars.map((pillar) => (
                <div key={pillar.marker} className="min-w-0 rounded-lg border border-border p-3.5 md:min-h-[190px] md:p-7">
                  <span className="font-mono text-[10px] text-primary md:text-xs">{pillar.marker}</span>
                  <h3 className="mt-3 font-display text-[clamp(1.15rem,2.5vw,2.8rem)] uppercase leading-none md:mt-8">{pillar.title}</h3>
                  <p className="mt-2 text-[11px] leading-snug text-muted-foreground md:max-w-[22ch] md:text-sm">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="relative overflow-hidden rounded-lg bg-primary px-6 py-9 text-primary-foreground md:px-12 md:py-14">
              <span className="pointer-events-none absolute -right-8 -top-8 size-40 bg-primary-foreground/10 [clip-path:polygon(0_0,100%_0,0_100%)]" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase">Let&apos;s build</p>
              <h2 className="mt-3 font-display text-4xl uppercase leading-none md:text-7xl">Ready to move?</h2>
              <p className="mt-4 max-w-[40ch] text-sm leading-relaxed md:text-base">Tell us what you have in mind. We&apos;d love to hear about it.</p>
              <Button asChild variant="kineticInverse" size="kinetic" className="mt-8 w-full justify-between sm:w-auto sm:min-w-[270px]">
                <a href="mailto:Info@urbantechhub.ng?subject=Let's%20build%20something">Info@urbantechhub.ng <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
          <Wordmark />
          <span className="font-mono text-[11px] text-muted-foreground">© {new Date().getFullYear()} · Lagos, Nigeria</span>
        </div>
      </footer>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight aria-hidden="true" className="-rotate-45" />;
}