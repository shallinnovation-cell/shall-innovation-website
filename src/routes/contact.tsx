import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Shall Innovation" },
      { name: "description", content: "Get in touch with Shall Innovation for building maintenance quotes, service requests and general inquiries." },
      { property: "og:title", content: "Contact — Shall Innovation" },
      { property: "og:description", content: "Reach our team for maintenance quotes and support." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire up to email service (e.g. Resend, SendGrid) via a server function.
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">Get in touch</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Let's talk about your building.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            Send us a message and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
            <h2 className="text-2xl font-bold text-foreground">Send a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">All fields required. We'll never share your details.</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                <input id="name" name="name" required className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</label>
                <input id="phone" name="phone" type="tel" required className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                <input id="email" name="email" type="email" required className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between gap-4">
                <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card-soft transition-smooth hover:opacity-90">
                  Send message <Send className="h-4 w-4" />
                </button>
                {sent && <span className="text-sm font-medium text-primary">Thanks — we'll be in touch shortly.</span>}
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-2">
          {[
            { icon: Phone, title: "Call us", body: "8087847465 / 0612 4493906" },
            { icon: Mail, title: "Email", body: "shallinnovation@gmail.com" },
            { icon: MapPin, title: "Office", body: "128 Maintenance Ave, Suite 400" },
            { icon: Clock, title: "Business Hours", body: "Mon–Fri: 8am – 6pm\nSat: 9am – 2pm\nSun: Emergency only" },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card-soft">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary-gradient text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground">{c.title}</h3>
                <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{c.body}</p>
              </div>
            </div>
          ))}

          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card-soft">
            <div className="relative flex aspect-[4/3] items-center justify-center bg-secondary/60">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.9_0.02_250)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.9_0.02_250)_1px,transparent_1px)] bg-[size:24px_24px] opacity-70" />
              <div className="relative flex flex-col items-center gap-2 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-gradient text-primary-foreground shadow-elegant">
                  <MapPin className="h-6 w-6" />
                </span>
                <p className="text-sm font-semibold text-foreground">Google Maps</p>
                <p className="text-xs text-muted-foreground">Map embed placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}