import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart } from "lucide-react";
import aboutImg from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Shall Innovation" },
      { name: "description", content: "Learn about Shall Innovation — a full-service building maintenance company built on craftsmanship, reliability and modern service standards." },
      { property: "og:title", content: "About — Shall Innovation" },
      { property: "og:description", content: "Our mission, values and story behind Shall Innovation's building maintenance services." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">About us</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Craftsmanship you can count on.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            Shall Innovation is a building maintenance company dedicated to keeping your properties safe, efficient and beautifully maintained.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <img src={aboutImg} alt="Modern building exterior" width={1200} height={800} loading="lazy" className="w-full rounded-2xl object-cover shadow-card-soft" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our story</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">Built on trust, powered by craft.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Founded to serve property managers who were tired of juggling multiple contractors, Shall Innovation brings every trade under one roof. We've grown into a full-service partner for offices, retail spaces, apartments and industrial facilities — trusted for our transparency, punctuality and quality.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our technicians are certified, insured and rigorously trained. Whether we're servicing a rooftop HVAC unit or repainting a lobby, we treat every project with the same level of professionalism.
          </p>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: Target, title: "Our Mission", body: "Deliver reliable, high-quality maintenance that protects our clients' investments and elevates every space we touch." },
            { icon: Eye, title: "Our Vision", body: "To be the most trusted single-source maintenance partner for property owners across the region." },
            { icon: Heart, title: "Our Values", body: "Integrity, craftsmanship, responsiveness — and treating every building as if it were our own." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-gradient text-primary-foreground">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}