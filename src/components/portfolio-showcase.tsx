import { useState } from "react";
import { ArrowRight, Check, Code2, ExternalLink, Megaphone, Ship, Smartphone } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { services, type Service } from "@/lib/services";

const showcases = [
  { id: "tobiddex", label: "Tobiddex Marine", icon: Ship, discipline: "Maritime & logistics", type: "Live project" },
  { id: "web", label: "Web experience", icon: Code2, discipline: "Web development", type: "Concept" },
  { id: "mobile", label: "Mobile flow", icon: Smartphone, discipline: "Mobile apps", type: "Concept" },
  { id: "campaign", label: "Campaign studio", icon: Megaphone, discipline: "Digital marketing", type: "Concept" },
] as const;

type ShowcaseId = (typeof showcases)[number]["id"];

export function PortfolioShowcase() {
  const [activeDemo, setActiveDemo] = useState<ShowcaseId>("tobiddex");
  const current = showcases.find((demo) => demo.id === activeDemo) ?? showcases[0];

  return (
    <section aria-label="Interactive project concepts" className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
      <div className="flex flex-col">
        <p className="font-mono text-[11px] uppercase text-primary">Live project + concepts</p>
        <div role="tablist" aria-label="Interactive concepts" className="mt-5 divide-y divide-border border-y border-border">
          {showcases.map((demo) => {
            const Icon = demo.icon;
            const selected = activeDemo === demo.id;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                id={`portfolio-tab-${demo.id}`}
                aria-selected={selected}
                aria-controls="portfolio-preview"
                onClick={() => setActiveDemo(demo.id)}
                className={`group flex w-full items-center gap-4 py-5 text-left transition-colors ${selected ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl uppercase leading-tight">{demo.label}</span>
                  <span className="mt-1 block font-mono text-[10px] uppercase">{demo.discipline}</span>
                </span>
                <ArrowRight aria-hidden="true" className={`size-4 shrink-0 transition-transform ${selected ? "translate-x-0 text-primary" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
              </button>
            );
          })}
        </div>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">Explore Tobiddex Marine’s live website alongside three hands-on digital experience concepts.</p>
      </div>

      <div id="portfolio-preview" role="tabpanel" aria-labelledby={`portfolio-tab-${activeDemo}`} className="min-h-[440px] overflow-hidden rounded-lg border border-background/10 bg-foreground text-background">
        <div className="flex items-center justify-between border-b border-background/10 px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true"><span className="size-2 rounded-full bg-destructive/70" /><span className="size-2 rounded-full bg-primary/60" /><span className="size-2 rounded-full bg-muted-foreground/60" /></div>
          <span className="font-mono text-[10px] uppercase text-background/60">{current.type} / {current.discipline}</span>
        </div>
        <div className="p-4 sm:p-7">
          {activeDemo === "web" && <WebsiteDemo />}
          {activeDemo === "mobile" && <MobileDemo />}
          {activeDemo === "campaign" && <CampaignDemo />}
          {activeDemo === "tobiddex" && <TobiddexDemo />}
        </div>
      </div>
    </section>
  );
}

function TobiddexDemo() {
  return (
    <div className="-m-4 bg-background text-foreground sm:-m-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
        <div>
          <p className="font-mono text-[10px] uppercase text-primary">Tobiddex Marine Limited</p>
          <p className="mt-1 text-sm text-muted-foreground">Maritime · logistics · trade · development</p>
        </div>
        <ButtonLink href="https://tobiddexmarinelimited.com" target="_blank" rel="noreferrer" size="sm" variant="kineticOutline">
          Open live project <ExternalLink aria-hidden="true" />
        </ButtonLink>
      </div>
      <iframe
        title="Interactive live website for Tobiddex Marine Limited"
        src="https://tobiddexmarinelimited.com"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-[520px] w-full border-0 bg-background"
      />
    </div>
  );
}

function WebsiteDemo() {
  const [page, setPage] = useState("Home");
  const [selectedService, setSelectedService] = useState<Service>(services[0]);
  const sampleServices = services.slice(0, 3);

  return (
    <div className="min-h-[350px] bg-background p-4 text-foreground sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <span className="font-display text-xl uppercase">Fieldnotes<span className="text-primary">/</span></span>
        <nav aria-label="Website demo navigation" className="flex flex-wrap gap-1">
          {["Home", "Services", "Contact"].map((item) => <Button key={item} type="button" size="sm" variant={page === item ? "kineticMenu" : "ghost"} onClick={() => setPage(item)}>{item}</Button>)}
        </nav>
      </div>
      {page === "Home" && <div className="grid gap-7 py-8 sm:grid-cols-[1fr_.8fr] sm:items-center"><div><p className="font-mono text-[10px] uppercase text-primary">Digital, with direction</p><h3 className="mt-3 max-w-[14ch] font-display text-4xl uppercase leading-[.95] sm:text-5xl">A better way to move forward.</h3><p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">A clear, responsive experience that helps people find what they need.</p><Button type="button" variant="kinetic" className="mt-5" onClick={() => setPage("Services")}>Explore services <ArrowRight aria-hidden="true" /></Button></div><div className="flex min-h-40 items-end border border-border bg-secondary p-4"><span className="font-mono text-[10px] uppercase text-muted-foreground">A sample digital experience</span></div></div>}
      {page === "Services" && <div className="py-7"><p className="font-mono text-[10px] uppercase text-primary">Selected capabilities</p><h3 className="mt-2 font-display text-3xl uppercase">Choose a direction.</h3><div className="mt-5 grid gap-2 sm:grid-cols-3">{sampleServices.map((service) => <button type="button" key={service.slug} onClick={() => setSelectedService(service)} className={`min-h-24 border p-3 text-left transition-colors ${selectedService.slug === service.slug ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}><span className="font-mono text-[10px] text-primary">{service.number}</span><span className="mt-2 block text-sm font-medium">{service.name}</span></button>)}</div><p aria-live="polite" className="mt-4 text-sm text-muted-foreground">{selectedService.short}</p></div>}
      {page === "Contact" && <div className="py-10"><p className="font-mono text-[10px] uppercase text-primary">Start a conversation</p><h3 className="mt-3 max-w-[16ch] font-display text-4xl uppercase">Tell us what you want to build.</h3><p className="mt-4 text-sm text-muted-foreground">A simple contact page keeps the next step close at hand.</p><Button type="button" variant="kineticOutline" className="mt-5" onClick={() => setPage("Home")}>Back to home</Button></div>}
    </div>
  );
}

function MobileDemo() {
  const [activeTab, setActiveTab] = useState("Today");
  const [selectedService, setSelectedService] = useState<Service>(services[0]);
  const [requested, setRequested] = useState(false);
  const mobileServices = services.slice(0, 4);

  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center gap-5 text-foreground sm:flex-row sm:gap-10">
      <div className="w-full max-w-[250px] rounded-[26px] border-4 border-secondary bg-background p-3 shadow-lg">
        <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-muted-foreground/40" />
        <div className="min-h-[245px] px-3 pb-3">
          <p className="font-mono text-[9px] uppercase text-primary">Field service / demo</p>
          <h3 className="mt-2 font-display text-2xl uppercase">{activeTab === "Today" ? "What do you need?" : activeTab === "Services" ? "Your services" : "Updates"}</h3>
          {activeTab === "Today" && <><p className="mt-2 text-xs text-muted-foreground">Choose a service to get started.</p><div className="mt-3 space-y-1.5">{mobileServices.map((service) => <button type="button" key={service.slug} onClick={() => { setSelectedService(service); setRequested(false); }} className={`flex w-full items-center justify-between border px-2.5 py-2 text-left text-xs ${selectedService.slug === service.slug ? "border-primary text-primary" : "border-border text-foreground"}`}>{service.name}<span aria-hidden="true">›</span></button>)}</div><Button type="button" size="sm" variant="kinetic" className="mt-3 w-full" onClick={() => setRequested(true)}>{requested ? <><Check aria-hidden="true" /> Request noted</> : "Request a follow-up"}</Button><p aria-live="polite" className="mt-2 min-h-4 text-center text-[9px] text-muted-foreground">{requested ? `Demo request for ${selectedService.name}` : "Preview only — nothing is submitted."}</p></>}
          {activeTab !== "Today" && <div className="mt-5 border border-border p-3"><p className="text-sm font-medium">{activeTab === "Services" ? selectedService.name : "You’re all caught up."}</p><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{activeTab === "Services" ? selectedService.short : "Updates would appear here in a finished app."}</p></div>}
        </div>
        <nav aria-label="Mobile demo navigation" className="grid grid-cols-3 border-t border-border pt-2">{["Today", "Services", "Updates"].map((item) => <Button key={item} type="button" size="sm" variant={activeTab === item ? "kineticMenu" : "ghost"} onClick={() => setActiveTab(item)} className="px-1 text-[10px]">{item}</Button>)}</nav>
      </div>
      <p className="max-w-[190px] text-sm leading-relaxed text-muted-foreground">Try a service request, then explore the bottom navigation. The preview never sends or saves your selection.</p>
    </div>
  );
}

const channels = [
  { name: "Search", goal: "Help people discover a service when they need it.", actions: ["Clarify the audience", "Shape useful content", "Review the next step"] },
  { name: "Social", goal: "Build a consistent conversation with the right audience.", actions: ["Choose a clear message", "Plan channel content", "Refine from feedback"] },
  { name: "Email", goal: "Keep useful updates connected to your customer journey.", actions: ["Set the purpose", "Write for the reader", "Measure engagement"] },
] as const;

function CampaignDemo() {
  const [channel, setChannel] = useState<(typeof channels)[number]["name"]>("Search");
  const [previewOpen, setPreviewOpen] = useState(false);
  const activeChannel = channels.find((item) => item.name === channel) ?? channels[0];

  return (
    <div className="min-h-[350px] bg-background p-4 text-foreground sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4"><div><p className="font-mono text-[10px] uppercase text-primary">Campaign planner / sample</p><h3 className="mt-2 font-display text-3xl uppercase">A focused next step.</h3></div><span className="border border-border px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground">Concept only</span></div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Campaign channel">{channels.map((item) => <Button key={item.name} type="button" size="sm" variant={channel === item.name ? "kineticMenu" : "kineticOutline"} onClick={() => { setChannel(item.name); setPreviewOpen(false); }}>{item.name}</Button>)}</div>
      <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_.8fr]">
        <div><p className="text-sm leading-relaxed text-muted-foreground">{activeChannel.goal}</p><ul className="mt-4 space-y-3">{activeChannel.actions.map((action, index) => <li key={action} className="flex items-center gap-3 text-sm"><span className="font-mono text-[10px] text-primary">0{index + 1}</span>{action}</li>)}</ul></div>
        <div className="border border-border p-4"><p className="font-mono text-[9px] uppercase text-muted-foreground">Message preview</p>{previewOpen ? <div aria-live="polite"><p className="mt-3 font-display text-xl uppercase">A clearer way to move forward.</p><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Discover a digital solution shaped around your goals.</p></div> : <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Select a channel, then preview a sample message.</p>}<Button type="button" size="sm" variant="kineticOutline" className="mt-4" onClick={() => setPreviewOpen((open) => !open)}>{previewOpen ? "Hide preview" : "Preview message"}</Button></div>
      </div>
    </div>
  );
}