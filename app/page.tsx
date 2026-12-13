import Link from "next/link"
import Image from "next/image"
import { Reveal } from "@/components/reveal"

const honeycombPattern = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.08' stroke-width='1.5' d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100'/>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.08' stroke-width='1.5' d='M28 0L28 34L0 50M28 34L56 50M0 84L28 100L56 84'/>
  </svg>`
)}")`

const profileCards = [
  {
    title: "Friske bier",
    desc: "Forebygging og kunnskap",
    href: "/biehelse",
    icon: (
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="#F5B400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8c-5 0-9 3.5-9 8s4 7 9 7 9-2.5 9-7-4-8-9-8z" />
        <path d="M16 23v11c0 5 8 10 8 10s8-5 8-10V23" />
      </svg>
    ),
  },
  {
    title: "Levende natur",
    desc: "Støtter pollinatorer og mangfold",
    href: "/mat-og-miljo",
    icon: (
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="#F5B400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8c-3 4-3 10 0 14 3-4 3-10 0-14z" fill="#F5B400" fillOpacity="0.25" />
        <path d="M10 22c5-3 11-3 14 0-5 3-11 3-14 0z" fill="#F5B400" fillOpacity="0.25" />
        <path d="M38 22c-5-3-11-3-14 0 5 3 11 3 14 0z" fill="#F5B400" fillOpacity="0.25" />
        <circle cx="24" cy="22" r="4" fill="#F5B400" fillOpacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Lokalt engasjement",
    desc: "Sammen for bier og miljø",
    href: "/bli-medlem",
    icon: (
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="#F5B400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="20" r="7" />
        <circle cx="34" cy="20" r="7" />
        <path d="M6 40c0-7 5-11 12-11s12 4 12 11" />
        <path d="M30 40c0-7 5-11 12-11s0 4 0 11" />
      </svg>
    ),
  },
  {
    title: "Kunnskap og deling",
    desc: "Praktiske råd og prosjekter",
    href: "/biehelse",
    icon: (
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" stroke="#F5B400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 6l14 7v14c0 8-6 13-14 16-8-3-14-8-14-16V13l14-7z" fill="#F5B400" fillOpacity="0.15" />
        <path d="M18 22h12M18 28h12M18 16h4" />
      </svg>
    ),
  },
]

const biehelseTopics = [
  { icon: "🛡️", title: "Forebygging", desc: "God drift, rutiner og oppfølging gir sterkere bifolk.", href: "/biehelse" },
  { icon: "🐝", title: "Bier og pollinatorer", desc: "Lær om honningbier, humler og vilde pollinatorer.", href: "/biehelse" },
  { icon: "🌿", title: "Naturmangfold", desc: "Blomsterrike områder styrker økosystemene.", href: "/mat-og-miljo" },
  { icon: "📖", title: "Kunnskapsdeling", desc: "Vi deler erfaringer og metoder som fungerer.", href: "/biehelse" },
]

export default function Home() {
  return (
    <main className="flex-1">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        {/* ==================== MOBILE LAYOUT (below lg) ==================== */}
        {/* Pollen-Pål banner at top */}
        <div className="relative lg:hidden">
          <Image
            src="/pollen-pal-tommel.jpg"
            alt="Pollen-Pål – OBNOs maskot"
            width={800}
            height={520}
            priority
            className="w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1f12]/40 to-[#0d1f12]" />
        </div>

        {/* Dark content area on mobile */}
        <div className="lg:hidden bg-[#0d1f12]">
          <div className="mx-auto max-w-7xl px-4 pt-8 pb-12">
            <div className="space-y-6 max-w-xl">
              <div className="obno-animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-xs font-medium text-[#FFE9A8] backdrop-blur">
                <span className="text-[#F5B400]">🌿</span>
                Biehelse • Pollinatorer • Naturmangfold
              </div>

              <h1 className="obno-animate-fade-up text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
                Bedre biehelse.
                <br />
                <span className="text-[#F5B400]">Sterkere natur.</span>
              </h1>

              <p className="obno-animate-fade-up text-base leading-relaxed text-white/85">
                Optimal Biehelse Norge (OBNO) er en frivillig organisasjon som jobber
                for robuste bifolk, tryggere økosystemer og mer kunnskap i hele landet.
                Sammen skaper vi et bedre miljø for bier, humler og alle pollinatorer.
              </p>

              <div className="obno-animate-fade-up flex flex-col gap-3">
                <Link
                  href="/bli-medlem"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F5B400] px-7 text-sm font-bold text-[#1a2e1a] shadow-lg shadow-[#F5B400]/30 transition-all hover:bg-[#FFD93D] hover:-translate-y-0.5"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4L12 17l-6.3 4.4L8 14l-6-4.6h7.6z"/></svg>
                  Bli medlem / støtt oss
                </Link>
                <Link
                  href="/biehelse"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Lær om biehelse
                </Link>
              </div>
            </div>

            {/* Glass cards - 2 columns on mobile */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {profileCards.map((card, i) => (
                <Reveal key={card.title} delay={i * 80}>
                  <Link
                    href={card.href}
                    className="group flex h-full items-center gap-3 rounded-2xl obno-glass-card p-3.5 transition-all hover:border-[#F5B400]/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <span className="scale-75">{card.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white">{card.title}</h3>
                      <p className="truncate text-[11px] text-white/60">{card.desc}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* ==================== DESKTOP LAYOUT (lg and up) ==================== */}
        <div className="hidden lg:block absolute inset-0">
          {/* Base background: Fredriksten fortress in golden light */}
          <div className="absolute inset-0">
            <Image
              src="/fredriksten.jpg"
              alt="Fredriksten festning i gyllent sollys"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Pollen-Pål on the right, blended into the landscape */}
          <div className="absolute inset-y-0 right-0 w-[52%]">
            <div className="relative h-full w-full">
              <Image
                src="/pollen-pal-tommel.jpg"
                alt="Pollen-Pål – OBNOs maskot"
                fill
                priority
                sizes="52vw"
                className="object-cover object-left-top obno-mask-blend-left"
              />
            </div>
          </div>

          {/* Dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f12]/92 via-[#0d1f12]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f12]/70 via-transparent to-[#0d1f12]/30" />

          {/* Warm golden glow accent */}
          <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-[#F5B400]/15 blur-3xl" />
        </div>

        {/* Desktop content */}
        <div className="hidden lg:block relative mx-auto max-w-7xl px-4 pt-10 pb-16 min-h-[720px]">
          <div className="grid lg:grid-cols-2 gap-8 min-h-[600px] items-center">
            <div className="space-y-7 max-w-xl">
              <div className="obno-animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-xs font-medium text-[#FFE9A8] backdrop-blur">
                <span className="text-[#F5B400]">🌿</span>
                Biehelse • Pollinatorer • Naturmangfold
              </div>

              <h1 className="obno-animate-fade-up text-6xl font-black leading-[1.02] tracking-tight text-white lg:text-7xl">
                Bedre biehelse.
                <br />
                <span className="text-[#F5B400]">Sterkere natur.</span>
              </h1>

              <p className="obno-animate-fade-up max-w-lg text-lg leading-relaxed text-white/85">
                Optimal Biehelse Norge (OBNO) er en frivillig organisasjon som jobber
                for robuste bifolk, tryggere økosystemer og mer kunnskap i hele landet.
                Sammen skaper vi et bedre miljø for bier, humler og alle pollinatorer.
              </p>

              <div className="obno-animate-fade-up flex gap-3 items-center">
                <Link
                  href="/bli-medlem"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F5B400] px-7 text-sm font-bold text-[#1a2e1a] shadow-lg shadow-[#F5B400]/30 transition-all hover:bg-[#FFD93D] hover:shadow-[#F5B400]/50 hover:-translate-y-0.5"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4L12 17l-6.3 4.4L8 14l-6-4.6h7.6z"/></svg>
                  Bli medlem / støtt oss
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                <Link
                  href="/biehelse"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20 hover:-translate-y-0.5"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Lær om biehelse
                </Link>
              </div>
            </div>
            <div />
          </div>

          {/* Glass cards at the bottom */}
          <div className="mt-14 grid gap-3 lg:grid-cols-4">
            {profileCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <Link
                  href={card.href}
                  className="group flex h-full items-center gap-4 rounded-2xl obno-glass-card p-4 transition-all hover:-translate-y-1 hover:border-[#F5B400]/50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    {card.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white">{card.title}</h3>
                    <p className="truncate text-xs text-white/60">{card.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Honeycomb curve divider (desktop only) */}
        <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none" />
      </section>

      {/* ===== PROSJEKT ===== */}
      <section className="relative bg-background">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ backgroundImage: honeycombPattern }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <Reveal className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              🌱 Vårt første prosjekt
            </div>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Pollinatorprosjektet vårt
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Vi bygger pollinatorbed for bier, humler og naturen – et praktisk prosjekt
              som gjør en forskjell lokalt.
            </p>
          </Reveal>

          <Reveal>
            <Link
              href="/mat-og-miljo"
              className="group block overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl transition-all hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="grid lg:grid-cols-[1.3fr_1fr]">
                <div className="relative min-h-[280px] overflow-hidden sm:min-h-[400px]">
                  <Image
                    src="/prosjekt-hero.png"
                    alt="Vårt første pollinatorprosjekt – bi på prestekrage i blomstereng"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/50 lg:to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F5B400] px-3 py-1 text-xs font-bold text-[#1a2e1a]">
                      🐝 Aktivt prosjekt
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                      Pollinatorbed ved Fredriksten Festning Camping
                    </h3>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#FFF7E0] p-4">
                      <div className="text-2xl">🌼</div>
                      <div className="mt-1 text-xs text-muted-foreground">Blomster</div>
                      <div className="font-bold">Pollinatorvennlige</div>
                    </div>
                    <div className="rounded-2xl bg-[#F0FDF4] p-4">
                      <div className="text-2xl">🐝</div>
                      <div className="mt-1 text-xs text-muted-foreground">Mål</div>
                      <div className="font-bold">Flere pollinatorer</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Et synlig symbol på samarbeid, naturglede og handling. Vi skaper
                    blomsterrike områder som gir mat, ly og trygghet til bier, humler
                    og andre pollinatorer.
                  </p>
                  <div className="inline-flex items-center gap-2 text-base font-bold text-primary transition-all group-hover:gap-3">
                    Åpne prosjektet
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== POLLINATORVENNLIG NATUR (image feature) ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/blomstereng.jpg"
            alt="Blomstereng med pollinatorvennlige blomster"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f12]/90 via-[#0d1f12]/60 to-[#0d1f12]/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
          <Reveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B400]/40 bg-[#F5B400]/15 px-4 py-1.5 text-xs font-semibold text-[#FFE9A8]">
              🌼 Pollinatorvennlig natur
            </div>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Mer blomster, mer liv
            </h2>
            <p className="mt-4 text-lg text-white/85">
              Blomsterrike områder og gode habitater gir pollinatorene mat og trygghet.
              Små grep i hager, parker og kulturlandskap kan gi stor effekt for
              naturmangfoldet.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/mat-og-miljo"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#F5B400] px-6 text-sm font-bold text-[#1a2e1a] shadow-lg shadow-[#F5B400]/30 transition-all hover:bg-[#FFD93D] hover:-translate-y-0.5"
              >
                Les om prosjektet
              </Link>
              <Link
                href="/biehelse"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
              >
                Lær mer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== BIEHELSE & KUNNSKAP ===== */}
      <section className="bg-gradient-to-b from-background to-[#FFF7E0]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src="/bie-pa-blomst.jpg"
                  alt="Bi som besøker en blomst"
                  width={600}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
                📚 Kunnskap
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Lær om biehelse
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Vi deler kunnskap om bier, humler og pollinatorer. God drift, rutiner
                og oppfølging gir sterkere bifolk og færre tap.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {biehelseTopics.map((t) => (
                  <Link
                    key={t.title}
                    href={t.href}
                    className="group flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFF7E0] to-[#FFE9A8] text-xl transition-transform group-hover:scale-110">
                      {t.icon}
                    </div>
                    <h3 className="text-base font-bold">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== ENGASJEMENT / MEDLEMSKAP ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#174B2C] via-[#1a5c36] to-[#0d2e1a] text-white">
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: honeycombPattern }}
        />
        <div className="absolute -left-20 top-10 h-[400px] w-[400px] rounded-full bg-[#F5B400]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              Sammen kan vi gjøre en forskjell.
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Bli med og bidra til bedre forhold for bier, humler og pollinatorer.
              Det finnes mange måter å engasjere seg på.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🤝", title: "Bli medlem", desc: "Registrer deg som medlem og støtt arbeidet vårt.", href: "/bli-medlem", cta: "Bli medlem" },
              { icon: "💛", title: "Støtt oss", desc: "Støtt organisasjonen økonomisk eller med utstyr.", href: "/bli-medlem", cta: "Støtt" },
              { icon: "🌱", title: "Delta i prosjekter", desc: "Delta på dugnad og lokaloppstart for pollinatorer.", href: "/mat-og-miljo", cta: "Se prosjekter" },
              { icon: "👤", title: "Min side", desc: "Logg inn, se medlemskort og registrer premier.", href: "/min-side", cta: "Logg inn" },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur transition-all hover:-translate-y-1.5 hover:border-[#F5B400]/50 hover:bg-white/10"
                >
                  <div className="text-4xl">{item.icon}</div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-white/70">{item.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#FFD93D]">
                    {item.cta}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOTTERI CTA ===== */}
      <section className="bg-gradient-to-b from-[#FFF7E0]/40 to-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <Reveal>
            <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-[#F5B400]/30 bg-gradient-to-r from-[#FFF7E0] via-white to-[#F0FDF4] p-8 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F5B400] px-3 py-1 text-xs font-bold text-[#1a2e1a]">
                  🎟️ Støtt arbeidet vårt
                </div>
                <h3 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  Kjøp et lodd i lotteriet
                </h3>
                <p className="mt-3 max-w-lg text-muted-foreground">
                  Alle inntekter går direkte til pollinatorprosjekter, bedre biehelse
                  og økt naturmangfold. Lykke til!
                </p>
              </div>
              <div className="flex lg:justify-end">
                <Link
                  href="/lodd"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-primary/50"
                >
                  Kjøp lodd
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M5 11h14v2H5zm0 4h14v2H5zM12 2a3 3 0 00-3 3v3H7v12h10V8h-2V5a3 3 0 00-3-3z"/></svg>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
