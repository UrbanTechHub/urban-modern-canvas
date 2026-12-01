import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { services } from "@/lib/services";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [
    { title: "Digital Services — UrbanTechHub" },
    { name: "description", content: "Explore UrbanTechHub's web development, mobile app, cloud, digital marketing and cybersecurity services." },
    { property: "og:title", content: "Digital Services — UrbanTechHub" },
    { property: "og:description", content: "Explore digital services built around your business and customers." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <main>
        <section className="border-b border-background/10 bg-foreground py-16 text-background md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <p className="font-mono text-xs uppercase text-primary">Our services</p>
            <h1 className="mt-5 max-w-[16ch] font-display text-4xl font-semibold leading-tight md:text-6xl">Digital capabilities. <span className="text-primary">Real-world focus.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">From the first idea to the systems that support it, we bring the digital skills your business needs to make progress.</p>
          </div>
        </section>
        <section className="bg-background px-5 py-12 md:px-8 md:py-20 lg:px-12"><div className="mx-auto max-w-7xl rounded-panel bg-foreground px-5 py-10 text-background sm:px-8 md:px-12 md:py-14">
          <div className="mb-9 text-center"><p className="font-mono text-xs uppercase text-primary">What we do</p><h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">The right tools for your next move.</h2></div>
          <div className="grid gap-3 md:grid-cols-2">
            {services.map((service) => (
              <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }} className="group grid min-h-[190px] grid-cols-[1fr_auto] gap-4 rounded-lg border border-background/10 bg-background/5 p-5 transition-colors hover:border-primary/60 hover:bg-background/10 md:p-7">
                <span className="col-span-2 font-mono text-xs text-background/55">{service.number} / 05</span>
                <div><h2 className="font-display text-lg font-semibold md:text-xl">{service.name}</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-background/70 md:text-base">{service.short}</p></div>
                <ArrowRight aria-hidden="true" className="mt-auto size-5 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div></section>
      </main>
    </SiteLayout>
  );
}
