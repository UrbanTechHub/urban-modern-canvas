import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SiteLayout } from "@/components/site-layout";
import { services, webDevelopmentPackages } from "@/lib/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.service.name} — UrbanTechHub` : "Service not found — UrbanTechHub";
    const description = loaderData?.service.intro ?? "Explore digital services from UrbanTechHub.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: ServiceNotFound,
  component: ServicePage,
});

function ServiceNotFound() {
  return <SiteLayout><main className="mx-auto min-h-[60vh] max-w-7xl px-5 py-24 md:px-8 lg:px-12"><p className="font-mono text-xs uppercase text-primary">Service / unavailable</p><h1 className="mt-5 font-display text-5xl uppercase">We couldn&apos;t find that service.</h1><Link to="/services" className="mt-8 inline-flex items-center gap-2 text-primary"><ArrowLeft aria-hidden="true" className="size-4" /> All services</Link></main></SiteLayout>;
}

function ServicePage() {
  const { service } = Route.useLoaderData();
  const currentIndex = services.findIndex((item) => item.slug === service.slug);
  const nextService = services[(currentIndex + 1) % services.length] ?? services[0];

  return (
    <SiteLayout>
      <main>
        <section className="border-b border-background/10 bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
          <Link to="/services" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-background/70 transition-colors hover:text-primary"><ArrowLeft aria-hidden="true" className="size-4" /> All services</Link>
          <p className="mt-12 font-mono text-[11px] uppercase text-primary">Service / {service.number}</p>
          <h1 className="mt-5 max-w-5xl font-display text-4xl font-semibold uppercase leading-tight md:text-6xl">{service.name}<span className="text-primary">.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">{service.intro}</p>
        </div></section>
        <section aria-labelledby="service-overview-heading" className="border-b border-border bg-muted py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[.8fr_1.2fr] md:gap-16 md:px-8 lg:px-12">
            <div><p className="font-mono text-[11px] uppercase text-primary">The approach</p><h2 id="service-overview-heading" className="mt-4 max-w-[14ch] font-display text-3xl font-semibold leading-tight md:text-4xl">Useful work, built around your needs.</h2></div>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">{service.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>
        <section className="bg-background px-5 py-12 md:px-8 md:py-20 lg:px-12"><div className="mx-auto grid max-w-7xl gap-10 rounded-panel bg-muted p-5 sm:p-8 md:grid-cols-[.8fr_1.2fr] md:gap-14 md:p-12">
          <div><p className="font-mono text-[11px] uppercase text-primary">How we can help</p><h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">Made for your next move.</h2></div>
          <ul className="divide-y divide-border">{service.details.map((detail, index) => <li key={detail} className="flex gap-5 py-5 first:pt-0 last:pb-0"><span className="font-mono text-xs text-primary">0{index + 1}</span><span className="text-base text-foreground">{detail}</span></li>)}</ul>
        </div></section>
        {service.slug === "web-development" ? (
          <section aria-labelledby="web-packages-heading" className="border-y border-border bg-background px-5 py-16 md:px-8 md:py-24 lg:px-12">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10 max-w-3xl md:mb-14"><p className="font-mono text-[11px] uppercase text-primary">Web development packages</p><h2 id="web-packages-heading" className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">Choose a package for your next step.</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Each package brings together core website needs with different page, hosting and support options.</p></div>
              <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {webDevelopmentPackages.map((plan) => (
                  <article key={plan.name} className="flex min-w-0 flex-col border border-border bg-card p-5 md:p-6">
                    <p className="font-mono text-xs uppercase text-primary">{plan.name}</p>
                    <p className="mt-3 font-display text-3xl font-semibold text-card-foreground">₦{plan.price.toLocaleString("en-NG")}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Package price</p>
                    <ul className="mt-5 flex-1 divide-y divide-border border-y border-border">
                      {plan.features.map((feature) => <li key={feature} className="py-2.5 text-sm leading-snug text-muted-foreground">{feature}</li>)}
                    </ul>
                    <ButtonLink className="mt-5 w-full" variant="kinetic" size="kinetic" href={`mailto:Info@urbantechhub.ng?subject=${encodeURIComponent(`Web development package: ${plan.name}`)}`}>Get started <ArrowRight aria-hidden="true" /></ButtonLink>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        <section className="bg-background px-5 py-12 md:px-8 md:py-16 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-panel bg-foreground px-6 py-9 text-background sm:px-10 md:flex-row md:items-center md:justify-between md:px-12"><div><p className="font-mono text-[11px] uppercase text-primary">Let&apos;s build</p><h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">Have a project in mind?</h2></div><ButtonLink variant="kinetic" size="kinetic" href={`mailto:Info@urbantechhub.ng?subject=${encodeURIComponent(`Let's discuss ${service.name}`)}`}>Talk to our team <ArrowRight aria-hidden="true" /></ButtonLink></div></section>
        <section className="py-7"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12"><Link to="/services/$slug" params={{ slug: nextService.slug }} className="group flex flex-col gap-2 border-b border-border py-5 sm:flex-row sm:items-center sm:justify-between"><span className="font-mono text-[11px] uppercase text-muted-foreground">Next capability / {nextService.number}</span><span className="inline-flex items-center gap-3 font-display text-2xl uppercase group-hover:text-primary">{nextService.name}<ArrowRight aria-hidden="true" className="size-5" /></span></Link></div></section>
      </main>
    </SiteLayout>
  );
}