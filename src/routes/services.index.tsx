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
        <section className="border-b border-border py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <p className="font-mono text-[11px] uppercase text-primary">What we do / 01—05</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl uppercase leading-[.95] md:text-7xl">Digital capabilities.<br /><span className="text-primary">Real-world focus.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">From the first idea to the systems that support it, we bring the digital skills your business needs to make progress.</p>
          </div>
        </section>
        <section className="py-10 md:py-16"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
          <div className="divide-y divide-border border-y border-border">
            {services.map((service) => (
              <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }} className="group grid gap-4 py-7 transition-colors hover:bg-card/50 md:grid-cols-[90px_1fr_1fr_40px] md:items-center md:gap-8 md:py-9">
                <span className="font-mono text-xs text-primary">{service.number} / 05</span>
                <h2 className="font-display text-3xl uppercase md:text-4xl">{service.name}</h2>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{service.short}</p>
                <ArrowRight aria-hidden="true" className="size-5 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div></section>
      </main>
    </SiteLayout>
  );
}
