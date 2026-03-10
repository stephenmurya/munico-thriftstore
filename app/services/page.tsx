import Link from "next/link";
import { ArrowRight, Boxes, Shirt, Star, Zap } from "lucide-react";
import type { ServiceIconName } from "@/data/site-data";
import { serviceOfferings } from "@/data/site-data";

const serviceIconMap: Record<ServiceIconName, typeof Star> = {
  star: Star,
  shirt: Shirt,
  boxes: Boxes,
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <p className="inline-flex border-2 border-ink bg-denim px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-paper">
          What We Do
        </p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(3rem,12vw,8rem)] leading-[0.86] tracking-wide text-ink">
          More Than Racks.
          <br />
          We Build Looks + Stock.
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-ink/85 sm:text-base">
          Munico offers practical services for shoppers, creators, and small fashion vendors. No
          checkout funnels here, just direct style support and curated thrift solutions.
        </p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {serviceOfferings.map((service) => {
            const Icon = serviceIconMap[service.icon];

            return (
              <article key={service.title} className="brutalist-card flex h-full flex-col p-5 sm:p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center border-3 border-ink bg-accent text-ink">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-ink">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm text-ink/85 sm:text-base">{service.summary}</p>

                <ul className="mt-4 space-y-2">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-ink/90">
                      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto border-t-2 border-ink/20 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {service.cta}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="brutalist-card grit-bg p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Build Your Request
          </p>
          <h2 className="mt-3 max-w-4xl font-display text-[clamp(2.5rem,10vw,6rem)] leading-[0.86] tracking-wide text-ink">
            Tell Us Your Budget + Vibe.
            <br />
            We Curate The Rest.
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="cta-neon inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
            >
              Send Service DM
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/locations"
              className="inline-flex items-center border-3 border-ink bg-paper px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition hover:bg-sand"
            >
              Visit In-Person
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
