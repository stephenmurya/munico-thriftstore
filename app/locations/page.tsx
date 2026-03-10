import { Clock3, MapPin, Navigation } from "lucide-react";
import { locationDetails } from "@/data/site-data";

export default function LocationsPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <p className="inline-flex items-center gap-2 border-2 border-ink bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
          <MapPin className="h-3.5 w-3.5" />
          Visit Us
        </p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(3rem,12vw,8rem)] leading-[0.86] tracking-wide text-ink">
          Kubwa + Gwarimpa.
          <br />
          Pull Up To The Rails.
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-ink/85 sm:text-base">
          Two Abuja locations, one curated standard. Check hours, map previews, and landmark
          directions before you head out.
        </p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {locationDetails.map((location) => (
            <article key={location.name} className="brutalist-card flex h-full flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-5xl leading-none tracking-wide text-ink">
                  {location.name}
                </h2>
                <span className="border-2 border-ink bg-denim px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper">
                  {location.tagline}
                </span>
              </div>

              <p className="mt-3 text-sm text-ink/90">{location.address}</p>

              <div className="mt-5 overflow-hidden border-3 border-ink">
                <div className="relative h-52 bg-sand sm:h-64">
                  <iframe
                    title={`${location.name} map preview`}
                    src={location.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full"
                  />
                  <p className="pointer-events-none absolute left-3 top-3 border-2 border-ink bg-paper px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Map Preview
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    <Clock3 className="h-4 w-4" />
                    Operating Hours
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {location.hours.map((hour) => (
                      <li key={`${location.name}-${hour.day}`} className="text-sm text-ink/90">
                        <span className="font-semibold">{hour.day}:</span> {hour.time}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Landmark Directions
                  </h3>
                  <p className="mt-3 text-sm text-ink/90">{location.landmarkDirections}</p>
                </div>
              </div>

              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neon mt-6 inline-flex w-fit items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
