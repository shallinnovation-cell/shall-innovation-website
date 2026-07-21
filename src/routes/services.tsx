import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, Droplets, Wind, Paintbrush, Sparkles, Hammer, ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Shall Innovation" },
      { name: "description", content: "Explore Shall Innovation's building maintenance services: electrical, plumbing, HVAC, painting, cleaning and general repairs." },
      { property: "og:title", content: "Services — Shall Innovation" },
      { property: "og:description", content: "Full-service building maintenance under one roof." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Zap, title: "Electrical", desc: "Certified electricians for installations, upgrades, fault-finding and safety inspections.", points: ["Panel upgrades", "Lighting installation", "Emergency callouts"] },
  { icon: Droplets, title: "Plumbing", desc: "From dripping taps to full pipe replacements — handled quickly and cleanly.", points: ["Leak detection", "Water heater service", "Drain cleaning"] },
  { icon: Wind, title: "HVAC", desc: "Keep heating and cooling systems efficient with expert service and maintenance plans.", points: ["Seasonal tune-ups", "Filter & coil service", "System repairs"] },
  { icon: Paintbrush, title: "Painting", desc: "Interior and exterior painting with premium finishes and clean prep work.", points: ["Surface prep", "Interior & exterior", "Commercial spaces"] },
  { icon: Sparkles, title: "Cleaning", desc: "Deep cleans, routine janitorial, and post-construction cleanup for any facility.", points: ["Daily janitorial", "Deep cleaning", "Window & floor care"] },
  { icon: Hammer, title: "General Repairs", desc: "One call for the long list — carpentry, patching, hardware and everything in between.", points: ["Drywall repair", "Carpentry", "Fixture replacement"] },
];

function ServicesPage() {
  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">What we do</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Services built around your building.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            Six core disciplines, one accountable team. Whatever your property needs, we've got you covered.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-gradient text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-foreground/80">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-hero-gradient px-8 py-12 text-center text-primary-foreground shadow-elegant sm:px-14">
          <h2 className="text-2xl font-bold sm:text-3xl">Need a service that isn't listed?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">Just ask — our team handles a wide range of building needs beyond this core list.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-smooth hover:opacity-95">
            Talk to our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}