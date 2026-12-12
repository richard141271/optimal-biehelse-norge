import Link from "next/link"

const honeycombPattern = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.06' stroke-width='1.5' d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100'/>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.06' stroke-width='1.5' d='M28 0L28 34L0 50M28 34L56 50M0 84L28 100L56 84'/>
  </svg>`
)}")`

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden border-b">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: honeycombPattern,
            backgroundColor: "oklch(0.985 0.02 88)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Fokus på biehelse, honningbier og ville pollinatorer
              </div>
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
                Bedre biehelse.
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Sterkere natur.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Optimal Biehelse Norge (OBNO) er en frivillig organisasjon som jobber
                for robuste bifolk, trygge økosystemer og mer kunnskap i hele landet.
                Samme skaper vi et bedre miljø for bier, humler og alle pollinatorer.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/bli-medlem"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/40 hover:-translate-y-0.5"
                >
                  Bli medlem / støtt oss
                </Link>
                <Link
                  href="/biehelse"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card/80 px-6 text-sm font-medium text-foreground backdrop-blur transition-all hover:bg-card hover:-translate-y-0.5"
                >
                  Lær om biehelse
                </Link>
              </div>
            </div>

            {/* Visual: decorative bee/honeycomb illustration */}
            <div className="relative hidden lg:block">
              <div className="relative mx-auto aspect-square w-full max-w-md">
                {/* Honeycomb cluster */}
                <svg
                  viewBox="0 0 400 400"
                  className="h-full w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="honeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.92 0.18 85)" />
                      <stop offset="100%" stopColor="oklch(0.82 0.16 80)" />
                    </linearGradient>
                  </defs>
                  {/* Background hexagons */}
                  {[
                    [200, 80],
                    [130, 120],
                    [270, 120],
                    [90, 200],
                    [200, 200],
                    [310, 200],
                    [130, 280],
                    [270, 280],
                    [200, 340],
                  ].map(([cx, cy], i) => (
                    <polygon
                      key={i}
                      points={`${cx},${cy - 40} ${cx + 35},${cy - 20} ${cx + 35},${cy + 20} ${cx},${cy + 40} ${cx - 35},${cy + 20} ${cx - 35},${cy - 20}`}
                      fill="url(#honeyGrad)"
                      stroke="oklch(0.7 0.14 80)"
                      strokeWidth="2"
                      opacity={i === 4 ? 1 : 0.5}
                    />
                  ))}
                  {/* Bee */}
                  <g transform="translate(180, 180)">
                    <ellipse cx="20" cy="20" rx="22" ry="16" fill="#fbbf24" />
                    <rect x="10" y="6" width="6" height="28" rx="3" fill="#1f2937" />
                    <rect x="22" y="6" width="6" height="28" rx="3" fill="#1f2937" />
                    <ellipse cx="8" cy="12" rx="12" ry="8" fill="white" opacity="0.8" />
                    <ellipse cx="32" cy="12" rx="12" ry="8" fill="white" opacity="0.8" />
                    <circle cx="38" cy="18" r="3" fill="#1f2937" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <Link
            href="/mat-og-miljo"
            className="group relative block overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/20 via-background to-background p-8 transition-all hover:shadow-xl hover:shadow-primary/10 sm:p-10"
          >
            <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  🌱 Lokale tiltak
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Vårt første pollinatorprosjekt
                </h2>
                <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                  Se hva vi bygger lokalt – pollinatorbed for bier, humler og naturen.
                  Et praktisk prosjekt som gjør en forskjell rett der vi er.
                </p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                  Åpne prosjektet
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="text-7xl sm:text-8xl">🐝</div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Utforsk OBNO</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Finn veien til medlemskap, kunnskap og din side.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/bli-medlem",
                title: "Bli medlem",
                desc: "Registrer medlemskap og finn Vipps/bankinfo.",
                icon: "🤝",
                accent: "from-green-500/10 to-transparent",
              },
              {
                href: "/biehelse",
                title: "Biehelse",
                desc: "Kunnskap, forebygging og tiltak.",
                icon: "📚",
                accent: "from-amber-500/10 to-transparent",
              },
              {
                href: "/om-oss",
                title: "Om oss",
                desc: "Hvem vi er og hva vi jobber for.",
                icon: "🌍",
                accent: "from-blue-500/10 to-transparent",
              },
              {
                href: "/min-side",
                title: "Min side",
                desc: "Logg inn, se medlemskort og registrer premier.",
                icon: "👤",
                accent: "from-purple-500/10 to-transparent",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${item.accent} bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10`}
              >
                <div className="text-3xl">{item.icon}</div>
                <div className="mt-4 text-base font-semibold tracking-tight">{item.title}</div>
                <div className="mt-1.5 text-sm text-muted-foreground">{item.desc}</div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Les mer
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LOTTERY CTA */}
      <section className="border-b bg-gradient-to-br from-primary/5 via-background to-accent/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-primary/20 bg-card/60 p-8 text-center backdrop-blur sm:flex-row sm:text-left">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                🎟️ Støtt arbeidet vårt
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                Kjøp et lodd i lotteriet
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Alle inntekter går direkte til pollinatorprosjekter. Lykke til!
              </p>
            </div>
            <Link
              href="/lodd"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
            >
              Kjøp lodd
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
