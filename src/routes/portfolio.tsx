import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio Projects & Concepts — UrbanTechHub" },
      { name: "description", content: "Explore the live Tobiddex Marine Limited website and interactive web, mobile and campaign concepts from UrbanTechHub." },
      { property: "og:title", content: "Portfolio Projects & Concepts — UrbanTechHub" },
      { property: "og:description", content: "Browse the live Tobiddex Marine Limited website alongside interactive digital experience concepts." },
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
            <p className="font-mono text-[11px] uppercase text-primary">Portfolio / Live project + concepts</p>
            <h1 className="mt-5 max-w-5xl font-display text-4xl font-semibold leading-tight md:text-6xl">A real project, <span className="text-primary">open to explore.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Browse the live Tobiddex Marine website alongside interactive web, mobile and campaign concepts. The concepts are previews; the live site is the real project.</p>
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