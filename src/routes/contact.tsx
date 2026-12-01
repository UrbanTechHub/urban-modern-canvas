import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact UrbanTechHub — Start a conversation" },
    { name: "description", content: "Contact UrbanTechHub in Lagos, Nigeria to discuss your web, mobile, cloud, digital marketing or cybersecurity project." },
    { property: "og:title", content: "Contact UrbanTechHub — Start a conversation" },
    { property: "og:description", content: "Tell UrbanTechHub what you have in mind. We would love to hear about it." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <main>
        <section className="border-b border-background/10 bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12"><p className="font-mono text-xs uppercase text-primary">Contact</p><h1 className="mt-5 max-w-[16ch] font-display text-4xl font-semibold leading-tight md:text-6xl">Let&apos;s build something <span className="text-primary">meaningful.</span></h1><p className="mt-7 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Have a question or a project in mind? Tell us a little about it and we&apos;ll take it from there.</p></div></section>
        <section className="py-16 md:py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1fr_1fr] md:px-8 lg:px-12">
          <div className="py-2"><p className="font-mono text-xs uppercase text-primary">Get in touch</p><h2 className="mt-4 max-w-[13ch] font-display text-3xl font-semibold leading-tight md:text-5xl">Your next move starts here.</h2><p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Share what you&apos;re looking to make, improve or solve. We&apos;re ready to hear what matters to you.</p><ButtonLink variant="kinetic" size="kinetic" className="mt-8" href="mailto:Info@urbantechhub.ng?subject=Let%27s%20build%20something">Email our team <ArrowUpRight aria-hidden="true" /></ButtonLink></div>
          <div className="divide-y divide-background/10 rounded-panel bg-foreground px-6 text-background sm:px-9">
            <a href="mailto:Info@urbantechhub.ng" className="group flex items-start gap-4 py-7"><Mail aria-hidden="true" className="mt-1 size-5 text-primary" /><span><span className="block font-mono text-[11px] uppercase text-background/55">Email</span><span className="mt-2 block break-all text-lg transition-colors group-hover:text-primary">Info@urbantechhub.ng</span></span><ArrowUpRight aria-hidden="true" className="ml-auto size-4 text-background/55" /></a>
            <div className="flex items-start gap-4 py-7"><MapPin aria-hidden="true" className="mt-1 size-5 text-primary" /><span><span className="block font-mono text-[11px] uppercase text-background/55">Based in</span><span className="mt-2 block text-lg">Lagos, Nigeria</span></span></div>
          </div>
        </div></section>
      </main>
    </SiteLayout>
  );
}