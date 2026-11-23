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
          <img src={infrastructure} alt="Connected server infrastructure with green-lit cables" width={1536} height={1024} fetchPriority="high" className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-20 grayscale" />
          <div className="pointer-events-none absolute inset-0 z-0 bg-background/80" />
          <div className="relative z-10 mx-auto flex min-h-[580px] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center md:min-h-[680px] md:px-8 lg:px-12">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-4 py-2 text-sm text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Digital solutions · Lagos, Nigeria</p>
            <h1 className="mt-8 max-w-[16ch] text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl">Digital that helps <span className="text-primary">you move forward.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">Web, mobile, cloud, marketing and security—brought together to support your next move.</p>
            <div className="mt-8 flex w-full max-w-[440px] flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink variant="kinetic" size="kinetic" className="justify-between" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Start a project <ArrowRight aria-hidden="true" /></ButtonLink>
              <ButtonLink variant="kineticOutline" size="kinetic" className="justify-between" href="/services">Explore services <ArrowRight aria-hidden="true" /></ButtonLink>
            </div>
          </div>
        </section>

        <section aria-label="Core capabilities" className="border-b border-border bg-muted py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-7 gap-y-3 px-5 text-sm font-medium text-muted-foreground md:gap-x-10 md:px-8 lg:px-12">
            {services.map((service) => <span key={service.slug}>{service.name}</span>)}
          </div>
        </section>

        <section id="services" className="scroll-mt-20 border-b border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between"><div><p className="mb-3 text-sm font-semibold text-primary">What we do</p><h2 className="max-w-[14ch] text-4xl font-semibold leading-tight md:text-6xl">One team, five capabilities.</h2></div><Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">Explore all services <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {services.map((service) => (
                <Link key={service.number} to="/services/$slug" params={{ slug: service.slug }} className="group flex min-h-[210px] flex-col justify-between border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-muted md:p-6">
                  <span className="text-sm text-muted-foreground">{service.number} / 05</span>
                  <div><h3 className="text-lg font-semibold transition-colors group-hover:text-primary">{service.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.short}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Learn more <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="process-heading" className="border-b border-border bg-muted py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
              <div className="md:sticky md:top-28 md:self-start">
                <p className="text-sm font-semibold text-primary">How we work</p>
                <h2 id="process-heading" className="mt-4 max-w-[12ch] text-4xl font-semibold leading-tight md:text-6xl">From first idea to what&apos;s next.</h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">A thoughtful process helps turn your goals into a digital experience your team can build on.</p>
              </div>
              <ol className="divide-y divide-border border-y border-border">
                {processSteps.map((step) => (
                  <li key={step.number} className="grid gap-3 py-5 sm:grid-cols-[56px_1fr] sm:gap-5 md:py-7">
                    <span className="text-sm font-semibold text-primary">{step.number}</span>
                    <div><h3 className="text-xl font-semibold md:text-2xl">{step.title}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">{step.copy}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="reasons-heading" className="border-b border-border py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold text-primary">Why UrbanTechHub</p><h2 id="reasons-heading" className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">Thoughtful technology, made practical.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">Industry expertise meets thoughtful technology, backed by a team committed to helping each project succeed.</p></div>
            <div className="mt-12 grid border-y border-border md:mt-16 md:grid-cols-3 md:divide-x md:divide-border">
              {reasons.map((reason, index) => (
                <article key={reason.title} className="grid grid-cols-[42px_1fr] gap-3 border-b border-border py-6 last:border-b-0 md:border-b-0 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                  <span className="text-sm font-semibold text-primary">0{index + 1}</span>
                  <div><h3 className="text-xl font-semibold">{reason.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.copy}</p></div>
                </article>
              ))}
            </div>
            <Link to="/portfolio" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">Explore interactive concepts <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-foreground py-16 text-background md:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
            <div><p className="text-sm font-semibold text-primary">Let&apos;s build</p><h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">Ready for your next move?</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-background/75">Tell us what you have in mind. We&apos;d love to hear about it.</p></div>
            <ButtonLink variant="kineticInverse" size="kinetic" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Start a conversation <ArrowRight aria-hidden="true" /></ButtonLink>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}