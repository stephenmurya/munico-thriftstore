import Link from "next/link";
import { ArrowRight, Leaf, Recycle, Search, Shirt, Truck } from "lucide-react";
import { sourcingSteps } from "@/data/site-data";

const stepIcons = [Truck, Search, Shirt, Recycle];

const sustainabilityFacts = [
  {
    label: "Textile Waste Cut",
    value: "Thousands of pieces redirected from landfill each quarter",
  },
  {
    label: "Wearability First",
    value: "Only strong-condition finds make it to Munico rails",
  },
  {
    label: "Low-Friction Shopping",
    value: "Curated racks remove random digging and decision fatigue",
  },
];

export default function SourcingPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <p className="inline-flex items-center gap-2 border-2 border-ink bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
          <Leaf className="h-3.5 w-3.5" />
          Our Process
        </p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(3rem,13vw,8.5rem)] leading-[0.86] tracking-wide text-ink">
          From Bale To Rail.
          <br />
          Curated, Not Chaotic.
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-ink/85 sm:text-base">
          We built Munico around one idea: sustainable style should still feel premium and easy to
          shop. Our sourcing flow keeps quality high while reducing unnecessary fashion waste.
        </p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            {sustainabilityFacts.map((fact) => (
              <article key={fact.label} className="brutalist-card grit-bg p-5 sm:p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {fact.label}
                </h2>
                <p className="mt-2 text-sm text-ink/90 sm:text-base">{fact.value}</p>
              </article>
            ))}

            <div className="brutalist-card bg-olive p-5 text-paper sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/70">
                Why It Matters
              </p>
              <h3 className="mt-3 font-display text-4xl leading-none tracking-wide">
                Better Thrift Experience, Better Planet Impact.
              </h3>
              <Link
                href="/services"
                className="cta-neon mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {sourcingSteps.map((step, index) => {
              const Icon = stepIcons[index] ?? Recycle;
              const showConnector = index < sourcingSteps.length - 1;

              return (
                <article key={step.title} className="relative pl-16">
                  <div className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center border-3 border-ink bg-sand text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  {showConnector ? (
                    <span className="absolute left-[21px] top-12 h-[calc(100%-2.3rem)] w-[3px] bg-ink/25" />
                  ) : null}

                  <div className="brutalist-card p-5 sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Step {index + 1}
                    </p>
                    <h2 className="mt-2 font-display text-4xl leading-none tracking-wide text-ink">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm text-ink/90 sm:text-base">{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
