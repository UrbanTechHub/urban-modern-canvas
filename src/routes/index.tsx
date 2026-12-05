import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Cloud, Code2, Megaphone, ShieldCheck, Smartphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SiteLayout } from "@/components/site-layout";
import { services } from "@/lib/services";
import astronaut from "@/assets/urban-tech-astronaut.png";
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
  const serviceIcons = [Code2, Smartphone, Cloud, Megaphone, ShieldCheck];

  return (
    <SiteLayout>
      <main>
        <section className="relative isolate overflow-hidden bg-foreground text-background">
          <img src={astronaut} alt="Astronaut floating among orbiting planets" width={1536} height={1024} fetchPriority="high" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[67%_center] opacity-90" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/20 md:via-foreground/60 md:to-transparent" />
          <div className="relative z-10 mx-auto flex min-h-[610px] max-w-7xl flex-col justify-center px-5 py-16 md:min-h-[700px] md:px-8 lg:px-12">
            <div className="max-w-[620px]">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-background/75"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Digital solutions · Lagos, Nigeria</p>
              <h1 className="mt-7 max-w-[12ch] font-display text-4xl font-semibold leading-[1.15] sm:text-5xl md:text-6xl">Digital that helps <span className="text-primary">you move forward.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-background/75 md:text-lg">Web, mobile, cloud, marketing and security—brought together to support your next move.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink variant="kinetic" size="kinetic" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Get in touch <ArrowRight aria-hidden="true" /></ButtonLink>
                <ButtonLink variant="kineticInverse" size="kinetic" href="/services">Explore services <ArrowRight aria-hidden="true" /></ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Core capabilities" className="border-b border-border bg-background py-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5 text-sm font-medium text-muted-foreground md:gap-x-12 md:px-8 lg:px-12">
            {services.map((service) => <span key={service.slug} className="whitespace-nowrap transition-colors hover:text-primary">{service.name}</span>)}
          </div>
        </section>

        <section aria-labelledby="foundation-heading" className="relative isolate overflow-hidden bg-foreground text-background">
          <img src={infrastructure} alt="Server racks connected by bright network cabling" width={1536} height={1024} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-foreground/55" />
          <div className="relative mx-auto flex min-h-[430px] max-w-7xl flex-col justify-center px-5 py-16 md:min-h-[500px] md:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase text-primary">A stronger foundation</p>
              <h2 id="foundation-heading" className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">Technology ready for your next stage.</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-background/80 md:text-lg">Bring your digital tools, infrastructure and day-to-day workflows together with practical support shaped around your business.</p>
              <ButtonLink className="mt-8" variant="kinetic" size="kinetic" href="/services/cloud-setup">Explore cloud setup <ArrowRight aria-hidden="true" /></ButtonLink>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-background px-5 py-12 md:px-8 md:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-panel bg-foreground px-5 py-12 text-background sm:px-8 md:px-12 md:py-16">
            <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14"><p className="mb-3 font-mono text-xs uppercase text-primary">Our services</p><h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">Delivering the right solutions.</h2><p className="mx-auto mt-4 max-w-2xl text-background/70">Digital capabilities shaped around your business and the people you serve.</p></div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <Link key={service.number} to="/services/$slug" params={{ slug: service.slug }} className="group flex min-h-[225px] flex-col rounded-lg border border-background/10 bg-background/5 p-5 transition-colors hover:border-primary/60 hover:bg-background/10 md:p-6">
                  <div className="flex items-center justify-between"><span className="font-mono text-xs text-background/55">{service.number} / 05</span>{(() => { const Icon = serviceIcons[Number(service.number) - 1] ?? Code2; return <Icon aria-hidden="true" className="size-5 text-primary" />; })()}</div>
                  <div className="mt-auto pt-8"><h3 className="font-display text-base font-semibold leading-snug transition-colors group-hover:text-primary md:text-lg">{service.name}</h3><p className="mt-2 text-sm leading-relaxed text-background/70">{service.short}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Learn more <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span></div>
                </Link>
              ))}
            </div>
            <Link to="/services" className="mx-auto mt-9 inline-flex items-center gap-2 text-sm font-semibold text-background transition-colors hover:text-primary">Explore all services <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </section>

        <section aria-labelledby="process-heading" className="border-b border-border bg-muted py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
              <div className="md:sticky md:top-28 md:self-start">
                <p className="font-mono text-xs uppercase text-primary">How we work</p>
                <h2 id="process-heading" className="mt-4 max-w-[12ch] font-display text-4xl font-semibold leading-tight md:text-6xl">From first idea to what&apos;s next.</h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">A thoughtful process helps turn your goals into a digital experience your team can build on.</p>
              </div>
              <ol className="divide-y divide-border border-y border-border">
                {processSteps.map((step) => (
                  <li key={step.number} className="grid gap-3 py-5 sm:grid-cols-[56px_1fr] sm:gap-5 md:py-7">
                    <span className="text-sm font-semibold text-primary">{step.number}</span>
                    <div><h3 className="font-display text-xl font-semibold md:text-2xl">{step.title}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">{step.copy}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="reasons-heading" className="border-b border-border bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl text-center"><p className="font-mono text-xs uppercase text-primary">Why UrbanTechHub</p><h2 id="reasons-heading" className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">Thoughtful technology, made practical.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">Industry expertise meets thoughtful technology, backed by a team committed to helping each project succeed.</p></div>
            <div className="mt-12 grid border-y border-border md:mt-16 md:grid-cols-3 md:divide-x md:divide-border">
              {reasons.map((reason, index) => (
                <article key={reason.title} className="grid grid-cols-[42px_1fr] gap-3 border-b border-border py-6 last:border-b-0 md:border-b-0 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                  <span className="text-sm font-semibold text-primary">0{index + 1}</span>
                  <div><h3 className="font-display text-xl font-semibold">{reason.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.copy}</p></div>
                </article>
              ))}
            </div>
            <Link to="/portfolio" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">Explore interactive concepts <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </section>

        <section aria-labelledby="portfolio-spotlight-heading" className="bg-primary py-16 text-primary-foreground md:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_auto] md:items-end md:px-8 lg:px-12">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase text-primary-foreground/75">Ideas into experiences</p>
              <h2 id="portfolio-spotlight-heading" className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">Make your next digital move with clarity.</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">See an interactive project and concepts that show how thoughtful digital work can come together.</p>
            </div>
            <ButtonLink variant="kineticInverse" size="kinetic" href="/portfolio">Explore our work <ArrowUpRight aria-hidden="true" /></ButtonLink>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-background px-5 py-12 md:px-8 md:py-20 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-panel bg-foreground px-6 py-10 text-background sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
            <div><p className="font-mono text-xs uppercase text-primary">Let&apos;s build</p><h2 className="mt-3 max-w-[18ch] font-display text-3xl font-semibold leading-tight md:text-5xl">Ready for your next move?</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-background/75">Tell us what you have in mind. We&apos;d love to hear about it.</p></div>
            <ButtonLink variant="kinetic" size="kinetic" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Start a conversation <ArrowRight aria-hidden="true" /></ButtonLink>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}