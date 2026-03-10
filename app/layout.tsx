import type { Metadata } from "next";
import Link from "next/link";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";
import { ArrowRight, Instagram, Music2 } from "lucide-react";
import { marqueeMessages, navLinks } from "@/data/site-data";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Munico Thriftstore | Curated Urban Thrift in Abuja",
    template: "%s | Munico Thriftstore",
  },
  description:
    "Munico Thriftstore is Abuja's curated vintage and sustainable fashion hub. Catch weekly bale drops, styling services, and visit our Kubwa and Gwarimpa stores.",
};

const loopedMarquee = [...marqueeMessages, ...marqueeMessages];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bebas.variable} ${spaceGrotesk.variable} antialiased`}>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper/95 backdrop-blur-sm">
            <div className="marquee border-b-4 border-ink bg-ink py-2 text-[11px] font-semibold text-paper sm:text-xs">
              <div className="marquee-track">
                {loopedMarquee.map((message, index) => (
                  <span key={`${message}-${index}`}>{message}</span>
                ))}
              </div>
            </div>

            <nav className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <Link href="/" className="inline-flex flex-col leading-none">
                <span className="font-display text-4xl tracking-wider text-ink">MUNICO</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                  Curated Urban Thrift - Abuja
                </span>
              </Link>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="border-2 border-ink bg-paper px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-sand sm:text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="mt-16 border-t-4 border-ink bg-ink text-paper">
            <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:px-8">
              <section>
                <h2 className="font-display text-4xl leading-none tracking-wider">
                  Join Drop Alerts
                </h2>
                <p className="mt-3 max-w-lg text-sm text-paper/85 sm:text-base">
                  Get first notice on bale openings, theme drops, and styling slots. No spam,
                  just actionable thrift intel.
                </p>
                <form action="#" className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="drop-alert-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="drop-alert-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border-3 border-paper bg-paper px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="cta-neon inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em]"
                  >
                    Notify Me
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </section>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-paper/70">
                  Quick Navigation
                </h3>
                <ul className="mt-4 space-y-2">
                  {navLinks.map((link) => (
                    <li key={`footer-${link.href}`}>
                      <Link
                        href={link.href}
                        className="text-sm uppercase tracking-[0.12em] text-paper transition hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-paper/70">
                  Community
                </h3>
                <div className="mt-4 space-y-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-paper transition hover:text-accent"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-paper transition hover:text-accent"
                  >
                    <Music2 className="h-4 w-4" />
                    TikTok
                  </a>
                </div>
              </section>
            </div>

            <div className="border-t border-paper/20">
              <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p>Munico Thriftstore - Kubwa + Gwarimpa - Abuja</p>
                <p>No carts. No checkout. Just weekly thrift drops.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
