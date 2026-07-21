import { createFileRoute } from "@tanstack/react-router";
import p1 from "@/assets/project1.jpg";
import p2 from "@/assets/project2.jpg";
import p3 from "@/assets/project3.jpg";
import p4 from "@/assets/project4.jpg";
import p5 from "@/assets/project5.jpg";
import p6 from "@/assets/project6.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Shall Innovation" },
      { name: "description", content: "Recent building maintenance projects completed by Shall Innovation across HVAC, electrical, plumbing, painting and cleaning." },
      { property: "og:title", content: "Projects — Shall Innovation" },
      { property: "og:description", content: "A showcase of completed building maintenance work." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const projects = [
  { img: p1, tag: "Office Renovation", title: "Full-floor commercial refresh", desc: "Complete interior refresh across three floors — paint, lighting, HVAC balancing and deep cleaning." },
  { img: p2, tag: "HVAC", title: "Rooftop unit overhaul", desc: "Serviced and re-commissioned six rooftop RTUs for a retail complex, restoring efficiency." },
  { img: p3, tag: "Electrical", title: "LED lighting retrofit", desc: "Replaced legacy fluorescent panels with high-efficiency LED across a corporate campus." },
  { img: p4, tag: "Plumbing", title: "Basement pipe replacement", desc: "Full re-piping of aging galvanized lines in a multi-unit residential building." },
  { img: p5, tag: "Cleaning", title: "Hotel lobby restoration", desc: "Deep cleaning and marble polishing program for a luxury hotel client." },
  { img: p6, tag: "Painting", title: "Office repaint program", desc: "Low-VOC interior repaint completed after-hours to avoid workday disruption." },
];

function ProjectsPage() {
  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">Recent work</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Projects that speak for themselves.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            A selection of recently completed maintenance jobs — big and small — across every discipline we serve.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} width={800} height={600} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">{p.tag}</span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}