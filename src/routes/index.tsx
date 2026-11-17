import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SiteLayout } from "@/components/site-layout";
import { services } from "@/lib/services";
import infrastructure from "@/assets/urban-tech-infrastructure.jpg";

const processSteps = [
  { number: "01", title: "Consultation & analysis", copy: "We start by understanding your business needs, goals and target audience." },
  { number: "02", title: "Strategic planning", copy: "A tailored strategy and roadmap shape the right next steps." },
  { number: "03", title: "Design & development", copy: "We bring your vision to life with thoughtful design and modern technology." },
  { number: "04", title: "Testing & quality assurance", copy: "Careful testing helps your project meet the highest standards." },
  { number: "05", title: "Launch & support", copy: "We launch your project and provide ongoing support and maintenance." },
];

const reasons = [
  { title: "Award-winning team", copy: "Recognized for excellence in digital solutions and client satisfaction." },
  { title: "Fast delivery", copy: "Projects delivered on time and within budget, without compromising on quality." },
  { title: "24/7 support", copy: "Round-the-clock support to help your digital presence run smoothly." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UrbanTechHub — Digital solutions built to move you forward" },
      { name: "description", content: "A Nigerian digital solutions partner for web development, mobile apps, cloud setup, digital marketing and cybersecurity." },
      { property: "og:title", content: "UrbanTechHub — Digital solutions built to move you forward" },
      { property: "og:description", content: "Web, mobile, cloud, marketing and security for ambitious businesses. Build what's next with UrbanTechHub." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { marker: "(a)", title: "Partner", description: "One team across your digital journey." },
  { marker: "(b)", title: "Precise", description: "Made around the problem at hand." },
  { marker: "(c)", title: "Secure", description: "Built with protection in mind." },
];

function Index() {
  return (
    <SiteLayout>
      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <img src={infrastructure} alt="Precision-connected server infrastructure with green-lit cables" width={1536} height={1024} fetchPriority="high" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] opacity-45 md:object-center md:opacity-75" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_92%,transparent)_45%,color-mix(in_oklab,var(--background)_20%,transparent)_100%)] max-md:bg-[linear-gradient(180deg,var(--background)_0%,color-mix(in_oklab,var(--background)_85%,transparent)_55%,color-mix(in_oklab,var(--background)_45%,transparent)_100%)]" />
          <div className="mx-auto flex min-h-[570px] max-w-7xl flex-col justify-center px-5 pb-14 pt-12 md:min-h-[690px] md:px-8 md:py-24 lg:px-12">
            <p className="animate-rise flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase text-primary md:text-xs"><span className="size-1.5 rounded-full bg-primary animate-blink" aria-hidden="true" />Nigeria · Built for what&apos;s next</p>
            <h1 className="animate-rise mt-6 max-w-[10ch] font-display text-[clamp(3.55rem,6.2vw,7.2rem)] uppercase leading-[.91] [animation-delay:80ms] md:mt-8">Digital that <span className="text-primary">moves</span> you forward<span className="text-primary">.</span></h1>
            <p className="animate-rise mt-7 max-w-[39ch] text-[15px] leading-relaxed text-muted-foreground [animation-delay:160ms] md:max-w-[47ch] md:text-lg">Web, mobile, cloud, marketing and security. Everything you need to build a stronger digital future, with one team in your corner.</p>
            <div className="animate-rise mt-8 flex max-w-[420px] flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <ButtonLink variant="kinetic" size="kinetic" className="justify-between sm:min-w-[190px]" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Start a project <ArrowRight aria-hidden="true" /></ButtonLink>
              <ButtonLink variant="kineticOutline" size="kinetic" className="sm:min-w-[190px]" href="/services">Explore our services</ButtonLink>
            </div>
          </div>
          <div className="absolute bottom-5 right-5 hidden items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground md:flex lg:right-12"><span className="h-px w-8 bg-primary" /> Digital solutions / 001</div>
        </section>

        <div aria-label="Our services" className="overflow-hidden border-b border-border bg-primary py-3 text-primary-foreground">
          <div className="flex w-max animate-drift items-center gap-8 whitespace-nowrap font-display text-base uppercase md:text-lg" aria-hidden="true">
            {[0, 1, 2, 3].map((item) => <span key={item}>Web development&nbsp; ✦ &nbsp;Mobile apps&nbsp; ✦ &nbsp;Cloud setup&nbsp; ✦ &nbsp;Digital marketing&nbsp; ✦ &nbsp;Cybersecurity&nbsp; ✦</span>)}
          </div>
        </div>

        <section id="services" className="scroll-mt-16 border-b border-border py-14 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mb-9 flex items-end justify-between gap-4 md:mb-14"><div><p className="mb-3 font-mono text-[11px] uppercase text-primary">What we do</p><h2 className="font-display text-4xl uppercase leading-none md:text-6xl">Capabilities</h2></div><Link to="/services" className="inline-flex items-center gap-2 pb-1 text-sm text-primary">All services <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              {services.map((service) => (
                <Link key={service.number} to="/services/$slug" params={{ slug: service.slug }} className="group relative flex min-h-[142px] flex-col justify-between overflow-hidden rounded-lg border border-border bg-card p-5 transition-colors duration-200 hover:border-primary/50 md:min-h-[250px] md:p-6">
                  <span className="absolute inset-y-0 left-0 w-1 bg-primary/70" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted-foreground">{service.number} / 05</span>
                  <div><h3 className="text-base font-semibold transition-colors duration-200 group-hover:text-primary md:text-lg">{service.name}</h3><p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">{service.short}</p><span className="mt-4 inline-flex items-center gap-1 text-xs text-primary">Explore <ArrowRight aria-hidden="true" className="size-3 transition-transform group-hover:translate-x-1" /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-16 border-b border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mb-9 flex items-end justify-between gap-4 md:mb-14"><div><p className="mb-3 font-mono text-[11px] uppercase text-primary">How we think</p><h2 className="font-display text-4xl uppercase leading-none md:text-6xl">Built with intent</h2></div><Link to="/about" className="hidden items-center gap-2 pb-1 text-sm text-primary sm:inline-flex">About us <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
            <div className="grid grid-cols-3 gap-2 md:gap-4">{pillars.map((pillar) => <div key={pillar.marker} className="min-w-0 rounded-lg border border-border p-3.5 md:min-h-[190px] md:p-7"><span className="font-mono text-[10px] text-primary md:text-xs">{pillar.marker}</span><h3 className="mt-3 font-display text-[clamp(1.15rem,2.5vw,2.8rem)] uppercase leading-none md:mt-8">{pillar.title}</h3><p className="mt-2 text-[11px] leading-snug text-muted-foreground md:max-w-[22ch] md:text-sm">{pillar.description}</p></div>)}</div>
          </div>
        </section>

        <section aria-labelledby="process-heading" className="border-b border-border bg-card/40 py-16 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="grid gap-8 md:grid-cols-[.75fr_1.25fr] md:gap-16">
              <div className="md:sticky md:top-28 md:self-start">
                <p className="font-mono text-[11px] uppercase text-primary">Our working process / 01—05</p>
                <h2 id="process-heading" className="mt-4 max-w-[12ch] font-display text-5xl uppercase leading-[.95] md:text-7xl">From first idea to <span className="text-primary">what&apos;s next.</span></h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">A step-by-step approach to transforming your digital presence and achieving measurable results.</p>
              </div>
              <ol className="divide-y divide-border border-y border-border">
                {processSteps.map((step) => (
                  <li key={step.number} className="grid gap-3 py-5 sm:grid-cols-[56px_1fr] sm:gap-5 md:py-7">
                    <span className="font-mono text-xs text-primary">{step.number}</span>
                    <div><h3 className="font-display text-2xl uppercase md:text-3xl">{step.title}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{step.copy}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="reasons-heading" className="border-b border-border py-16 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end md:gap-16">
              <div><p className="font-mono text-[11px] uppercase text-primary">Why choose us</p><h2 id="reasons-heading" className="mt-4 max-w-[11ch] font-display text-5xl uppercase leading-[.95] md:text-7xl">Excellence in every project.</h2></div>
              <p className="max-w-xl pb-1 text-base leading-relaxed text-muted-foreground md:text-lg">Industry expertise meets thoughtful technology, backed by a team committed to helping each project succeed.</p>
            </div>
            <div className="mt-10 grid border-y border-border md:mt-16 md:grid-cols-3 md:divide-x md:divide-border">
              {reasons.map((reason, index) => (
                <article key={reason.title} className="grid grid-cols-[42px_1fr] gap-3 border-b border-border py-6 last:border-b-0 md:border-b-0 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                  <span className="font-mono text-xs text-primary">0{index + 1}</span>
                  <div><h3 className="font-display text-2xl uppercase">{reason.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.copy}</p></div>
                </article>
              ))}
            </div>
            <Link to="/portfolio" className="mt-8 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-foreground">Explore interactive concepts <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12"><div className="relative overflow-hidden rounded-lg bg-primary px-6 py-9 text-primary-foreground md:px-12 md:py-14"><span className="pointer-events-none absolute -right-8 -top-8 size-40 bg-primary-foreground/10 [clip-path:polygon(0_0,100%_0,0_100%)]" aria-hidden="true" /><p className="font-mono text-[11px] uppercase">Let&apos;s build</p><h2 className="mt-3 font-display text-4xl uppercase leading-none md:text-7xl">Ready to move?</h2><p className="mt-4 max-w-[40ch] text-sm leading-relaxed md:text-base">Tell us what you have in mind. We&apos;d love to hear about it.</p><ButtonLink variant="kineticInverse" size="kinetic" className="mt-8 w-full justify-between sm:w-auto sm:min-w-[270px]" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Info@urbantechhub.ng <ArrowRight aria-hidden="true" /></ButtonLink></div></div>
        </section>
      </main>
    </SiteLayout>
  );
}