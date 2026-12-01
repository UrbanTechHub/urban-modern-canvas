import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio Concepts — UrbanTechHub" },
      { name: "description", content: "Explore interactive web, mobile and campaign concepts from UrbanTechHub. Our published portfolio is coming soon." },
      { property: "og:title", content: "Portfolio Concepts — UrbanTechHub" },
      { property: "og:description", content: "Try interactive digital experience concepts while our published project portfolio is in progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <SiteLayout>
      <main>
        <section className="border-b border-background/10 bg-foreground py-16 text-background md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <p className="font-mono text-[11px] uppercase text-primary">Portfolio / Interactive concepts</p>
            <h1 className="mt-5 max-w-5xl font-display text-4xl font-semibold leading-tight md:text-6xl">Explore what digital can <span className="text-primary">feel like.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Our published portfolio is coming soon. In the meantime, explore these interactive concepts—examples of digital experiences, not completed client projects.</p>
          </div>
        </section>
        <section className="bg-background px-5 py-12 md:px-8 md:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-panel bg-foreground px-5 py-9 text-background sm:px-8 md:px-12 md:py-14"><PortfolioShowcase /></div>
        </section>
        <section className="bg-background px-5 py-12 md:px-8 md:py-16 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-panel bg-muted px-6 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div><p className="font-mono text-[11px] uppercase text-primary">Your next project</p><h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">Let&apos;s make it real.</h2></div>
            <ButtonLink variant="kinetic" size="kinetic" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Talk to our team <ArrowRight aria-hidden="true" /></ButtonLink>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}