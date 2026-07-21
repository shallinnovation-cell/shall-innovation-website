import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Droplets, Wind, Paintbrush, Sparkles, Hammer, ShieldCheck, Clock, Users, Award } from "lucide-react";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shall Innovation — Professional Building Maintenance" },
      { name: "description", content: "Complete building maintenance services: electrical, plumbing, HVAC, painting, cleaning and repairs. Trusted by property managers nationwide." },
      { property: "og:title", content: "Shall Innovation — Professional Building Maintenance" },
      { property: "og:description", content: "Complete building maintenance you can trust — from HVAC to repairs." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const services = [
  { icon: Zap, title: "Electrical", desc: "Safe, code-compliant electrical work and upgrades." },
  { icon: Droplets, title: "Plumbing", desc: "Leak repair, installations and preventative care." },
  { icon: Wind, title: "HVAC", desc: "Heating and cooling systems maintained year-round." },
  { icon: Paintbrush, title: "Painting", desc: "Interior and exterior finishes done right." },
  { icon: Sparkles, title: "Cleaning", desc: "Deep and routine cleaning for any facility." },
  { icon: Hammer, title: "General Repairs", desc: "Handyman services from patching to overhauls." },
];

const reasons = [
  { icon: ShieldCheck, title: "Licensed & Insured", desc: "Fully certified technicians you can trust in your building." },
  { icon: Clock, title: "24/7 Emergency", desc: "Rapid response when something can't wait until morning." },
  { icon: Users, title: "Skilled Team", desc: "Experienced tradespeople across every discipline." },
  { icon: Award, title: "Quality Guarantee", desc: "We stand behind every job with a service warranty." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center animate-fade-in-up">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Building Maintenance Experts
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Keeping your buildings running beautifully.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              From routine upkeep to urgent repairs, Shall Innovation delivers dependable maintenance for commercial and residential properties — done right the first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary shadow-elegant transition-smooth hover:opacity-95">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-smooth hover:bg-white/20">
                Explore Services
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
              {[["15+", "Years"], ["500+", "Projects"], ["24/7", "Support"]].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-bold">{n}</dt>
                  <dd className="text-xs uppercase tracking-wider text-white/70">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative animate-fade-in-up">
            <div className="absolute -inset-4 rounded-3xl bg-white/10 blur-2xl" />
            <img
              src={heroImg}
              alt="Building maintenance technician on site"
              width={1600}
              height={900}
              className="relative w-full rounded-2xl object-cover shadow-elegant"
            />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Who we are</span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          A single team for every building need.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Shall Innovation is a full-service maintenance company built for property owners and facility managers who want one reliable partner across trades. We combine skilled craftsmanship with modern service standards — transparent pricing, on-time crews, and workmanship that lasts.
        </p>
      </section>

      {/* Services */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Services</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Complete building care, under one roof.</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="group rounded-2xl border border-border bg-card p-7 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-gradient text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              See all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Why choose us</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Dependable service. Skilled crews. Real accountability.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              We treat your property like our own. Every job is handled by trained specialists, documented thoroughly, and backed by our guarantee.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-xl border border-border bg-card p-6 transition-smooth hover:border-primary/40">
                <r.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold text-foreground">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-hero-gradient px-8 py-14 text-center text-primary-foreground shadow-elegant sm:px-14">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to simplify building maintenance?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85">
            Get a fast, no-obligation quote. We'll assess your needs and put together a plan that keeps your property in top condition.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-7 py-3 text-sm font-semibold text-primary shadow-elegant transition-smooth hover:opacity-95">
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
