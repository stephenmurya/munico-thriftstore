import Link from "next/link";
import { CalendarDays, MapPin, Sparkles, Zap } from "lucide-react";
import type { DropAlert } from "@/data/site-data";

type DropAlertCardProps = {
  drop: DropAlert;
};

export function DropAlertCard({ drop }: DropAlertCardProps) {
  return (
    <article className="brutalist-card grit-bg flex h-full flex-col p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.18em]">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-3 py-1 text-ink">
          <Zap className="h-3.5 w-3.5" />
          Drop Alert
        </span>
        <span className="text-muted">Upcoming</span>
      </div>

      <h3 className="font-display text-4xl leading-none tracking-wide text-ink">
        {drop.title}
      </h3>

      <div className="mt-4 space-y-2 text-sm text-ink/90">
        <p className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4" />
          <span>
            {drop.day} - {drop.time}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{drop.location} store</span>
        </p>
        <p className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <span>{drop.focus}</span>
        </p>
      </div>

      <p className="mt-4 border-l-4 border-ink pl-3 text-sm text-ink/85">{drop.vibe}</p>

      <Link
        href="/locations"
        className="cta-neon mt-6 inline-flex w-fit items-center justify-center rounded-none px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em]"
      >
        Plan Your Visit
      </Link>
    </article>
  );
}
