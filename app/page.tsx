import Link from "next/link";
import { ArrowRight, CalendarClock, Instagram, Music2 } from "lucide-react";
import { DropAlertCard } from "@/components/drop-alert-card";
import { dropAlerts, weeklyDropSchedule } from "@/data/site-data";

const lookbookTiles = [
  {
    label: "Archive Denim",
    className:
      "col-span-2 row-span-2 bg-[linear-gradient(120deg,#6b8198,#8ea2b8)] -rotate-1",
  },
  {
    label: "Cargo Rotation",
    className: "col-span-2 row-span-1 bg-[linear-gradient(120deg,#556243,#73835d)] rotate-1",
  },
  {
    label: "Retro Tees",
    className:
      "col-span-1 row-span-2 bg-[linear-gradient(120deg,#8a806f,#b1a085)] -rotate-2",
  },
  {
    label: "Layer Stack",
    className:
      "col-span-1 row-span-1 bg-[linear-gradient(120deg,#322f2a,#5a5448)] text-paper rotate-2",
  },
  {
    label: "Street Picks",
    className: "col-span-2 row-span-1 bg-[linear-gradient(120deg,#d1bf9f,#e7dac5)]",
  },
  {
    label: "Weekend Rails",
    className:
      "col-span-2 row-span-2 bg-[linear-gradient(120deg,#3d4a30,#63784e)] text-paper rotate-1",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="inline-flex border-2 border-ink bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              The Vibe - Abuja Thrift Culture
            </p>
            <h1 className="mt-5 font-display text-[clamp(3.3rem,17vw,10rem)] leading-[0.85] tracking-wide text-ink">
              REWEAR.
              <br />
              RECYCLE.
              <br />
              REIGN.
            </h1>
            <p className="mt-5 max-w-2xl text-sm text-ink/85 sm:text-base">
              Munico Thriftstore is where curated vintage meets everyday street confidence. We
              source strong pieces, sort hard, and drop often so you spend less time digging and
              more time stepping out.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/locations"
                className="cta-neon inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
              >
                Visit Kubwa + Gwarimpa
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#drop-alerts"
                className="inline-flex items-center border-3 border-ink bg-paper px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition hover:bg-sand"
              >
                See Upcoming Drops
              </a>
            </div>
          </div>

          <div className="grid auto-rows-[82px] grid-cols-4 gap-3 sm:auto-rows-[95px]">
            {lookbookTiles.map((tile) => (
              <div
                key={tile.label}
                className={`relative overflow-hidden border-3 border-ink p-3 shadow-[4px_4px_0_var(--ink)] transition hover:translate-y-[-2px] ${tile.className}`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(0_0_0_/_0.28)_100%)]" />
                <p className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                  {tile.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="drop-alerts" className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-5xl leading-none tracking-wide text-ink sm:text-6xl">
            Next Bale Alerts
          </h2>
          <p className="inline-flex items-center gap-2 border-2 border-ink bg-denim px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-paper">
            <CalendarClock className="h-4 w-4" />
            Weekly Inventory Unboxings
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {dropAlerts.map((drop) => (
            <DropAlertCard key={drop.title} drop={drop} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="brutalist-card grit-bg p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Weekly Drop Schedule
            </p>
            <h2 className="mt-3 font-display text-5xl leading-none tracking-wide text-ink">
              Plan The Pull-Up.
            </h2>
            <p className="mt-3 text-sm text-ink/85 sm:text-base">
              Each day has a different rack mood. Catch your preferred themes before the best
              pieces move.
            </p>
            <Link
              href="/locations"
              className="cta-neon mt-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em]"
            >
              Get Store Directions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {weeklyDropSchedule.map((item) => (
              <article key={item.day} className="brutalist-card p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-4xl leading-none tracking-wide text-ink">
                    {item.day}
                  </h3>
                  <span className="border-2 border-ink bg-accent px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    {item.location}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-ink/90">
                  {item.theme}
                </p>
                <p className="mt-1 text-sm text-muted">{item.timeWindow}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="brutalist-card grit-bg p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Daily Rack Updates
          </p>
          <h2 className="mt-3 max-w-4xl font-display text-[clamp(2.6rem,11vw,6.5rem)] leading-[0.86] tracking-wide text-ink">
            Follow The Feed Before The Best Picks Disappear.
          </h2>
          <p className="mt-4 max-w-3xl text-sm text-ink/85 sm:text-base">
            We post daily outfit flips, rack previews, and same-day drop notices on social. If you
            like moving early on new rails, this is your advantage.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="cta-neon inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
            >
              <Instagram className="h-4 w-4" />
              Instagram Updates
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-3 border-ink bg-paper px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition hover:bg-sand"
            >
              <Music2 className="h-4 w-4" />
              TikTok Highlights
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
