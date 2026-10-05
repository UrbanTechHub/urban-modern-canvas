import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About UrbanTechHub — Digital, with intent" },
    { name: "description", content: "Meet UrbanTechHub, a Nigerian digital solutions partner focused on thoughtful technology and practical progress." },
    { property: "og:title", content: "About UrbanTechHub — Digital, with intent" },
    { property: "og:description", content: "A Nigerian digital solutions partner for businesses ready to move forward." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

const principles = [
  { number: "01", title: "Partner", copy: "We work alongside your team, making the complex feel clear and keeping the work connected to your goals." },
  { number: "02", title: "Precise", copy: "We start with the problem to solve, then shape the right approach instead of reaching for one-size-fits-all answers." },
  { number: "03", title: "Secure", copy: "We keep resilience and protection in the conversation as digital products and operations take shape." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <main>
        <section className="border-b border-border py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12"><p className="font-mono text-[11px] uppercase text-primary">About / UrbanTechHub</p><h1 className="mt-5 max-w-4xl font-display text-5xl uppercase leading-[.95] md:text-7xl">Technology should move your business <span className="text-primary">forward.</span></h1><p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">UrbanTechHub is a Nigerian digital solutions partner helping businesses build, improve and protect their digital presence.</p></div></section>
        <section className="py-16 md:py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:px-8 lg:px-12"><div><p className="font-mono text-[11px] uppercase text-primary">Our point of view</p><h2 className="mt-4 font-display text-4xl uppercase leading-none md:text-5xl">People first.<br />Technology with purpose.</h2></div><div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg"><p>Good digital work starts with listening: to the people you serve, to the challenges your team faces and to the outcomes your business wants to create.</p><p>From web and mobile experiences to cloud, marketing and security, we bring a connected set of capabilities to help you take the next step with confidence.</p><p>Based in Lagos, Nigeria, we partner with businesses looking for a thoughtful, practical approach to what comes next.</p></div></div></section>
        <section className="border-y border-border bg-card/40 py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12"><p className="font-mono text-[11px] uppercase text-primary">How we work</p><h2 className="mt-4 font-display text-4xl uppercase md:text-6xl">Built with intent</h2><div className="mt-10 grid gap-px bg-border md:grid-cols-3">{principles.map((item) => <article key={item.number} className="bg-background p-6 md:min-h-[220px] md:p-8"><span className="font-mono text-xs text-primary">{item.number} / 03</span><h3 className="mt-8 font-display text-3xl uppercase">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.copy}</p></article>)}</div></div></section>
        <section className="py-14 md:py-20"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between md:px-8 lg:px-12"><div><p className="font-mono text-[11px] uppercase text-primary">Explore our work</p><h2 className="mt-3 font-display text-3xl uppercase md:text-4xl">Find the right capability.</h2></div><Link to="/services" className="inline-flex items-center gap-2 text-primary">See all services <ArrowRight aria-hidden="true" className="size-4" /></Link></div></section>
      </main>
    </SiteLayout>
  );
}