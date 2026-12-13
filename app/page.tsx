import Link from "next/link"
import Image from "next/image"
import { Reveal } from "@/components/reveal"

const honeycombPattern = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.08' stroke-width='1.5' d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100'/>
    <path fill='none' stroke='%23174B2C' stroke-opacity='0.08' stroke-width='1.5' d='M28 0L28 34L0 50M28 34L56 50M0 84L28 100L56 84'/>
  </svg>`
)}")`

function PollenPal() {
  return (
    <svg viewBox="0 0 420 480" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FFD93D" />
          <stop offset="55%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#D98E00" />
        </radialGradient>
        <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9EB5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FF9EB5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {/* Wings */}
      <g className="obno-animate-wing" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
        <ellipse cx="130" cy="180" rx="58" ry="90" fill="url(#wingGrad)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" transform="rotate(-20 130 180)" />
      </g>
      <g className="obno-animate-wing" style={{ transformBox: "fill-box", transformOrigin: "center bottom", animationDelay: "0.06s" }}>
        <ellipse cx="290" cy="180" rx="58" ry="90" fill="url(#wingGrad)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" transform="rotate(20 290 180)" />
      </g>

      {/* Body */}
      <ellipse cx="210" cy="310" rx="140" ry="150" fill="url(#bodyGrad)" stroke="#A86A00" strokeWidth="3" />

      {/* Stripes */}
      <path d="M 90 260 Q 210 290 330 260" stroke="#3D2314" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M 80 330 Q 210 360 340 330" stroke="#3D2314" strokeWidth="28" fill="none" strokeLinecap="round" />

      {/* Head */}
      <circle cx="210" cy="195" r="92" fill="url(#bodyGrad)" stroke="#A86A00" strokeWidth="3" />

      {/* Antennae */}
      <g className="obno-animate-sway" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
        <path d="M 170 120 Q 150 70 135 55" stroke="#3D2314" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="132" cy="50" r="11" fill="#3D2314" />
      </g>
      <g className="obno-animate-sway" style={{ transformBox: "fill-box", transformOrigin: "center bottom", animationDelay: "0.5s" }}>
        <path d="M 250 120 Q 270 70 285 55" stroke="#3D2314" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="288" cy="50" r="11" fill="#3D2314" />
      </g>

      {/* Cheeks */}
      <ellipse cx="145" cy="210" rx="24" ry="18" fill="url(#cheekGrad)" />
      <ellipse cx="275" cy="210" rx="24" ry="18" fill="url(#cheekGrad)" />

      {/* Eyes */}
      <g>
        <ellipse cx="178" cy="185" rx="22" ry="26" fill="#2D1810" />
        <ellipse cx="242" cy="185" rx="22" ry="26" fill="#2D1810" />
        <circle cx="185" cy="178" r="8" fill="#ffffff" />
        <circle cx="249" cy="178" r="8" fill="#ffffff" />
        <circle cx="172" cy="195" r="3.5" fill="#ffffff" opacity="0.7" />
        <circle cx="236" cy="195" r="3.5" fill="#ffffff" opacity="0.7" />
      </g>

      {/* Smile */}
      <path d="M 175 225 Q 210 255 245 225" stroke="#3D2314" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 185 230 Q 210 248 235 230" fill="#C44569" opacity="0.6" />

      {/* Thumbs up hand */}
      <g transform="translate(310, 330) rotate(15)">
        <ellipse cx="0" cy="0" rx="34" ry="38" fill="url(#bodyGrad)" stroke="#A86A00" strokeWidth="2.5" />
        <path d="M -12 -30 Q -8 -50 8 -48 Q 14 -42 10 -28" fill="#E8A800" stroke="#A86A00" strokeWidth="2" />
      </g>
    </svg>
  )
}

function FlyingBee({ className, size = 44, delay = "" }: { className: string; size?: number; delay?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={`pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      <ellipse cx="22" cy="20" rx="14" ry="9" fill="#ffffff" opacity="0.85" />
      <ellipse cx="38" cy="20" rx="14" ry="9" fill="#ffffff" opacity="0.85" />
      <ellipse cx="30" cy="36" rx="16" ry="18" fill="#F5B400" stroke="#A86A00" strokeWidth="1.5" />
      <path d="M 17 30 Q 30 36 43 30" stroke="#3D2314" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M 16 42 Q 30 48 44 42" stroke="#3D2314" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="20" r="11" fill="#F5B400" stroke="#A86A00" strokeWidth="1.5" />
      <circle cx="26" cy="19" r="2.5" fill="#2D1810" />
      <circle cx="34" cy="19" r="2.5" fill="#2D1810" />
    </svg>
  )
}

const profileCards = [
  {
    title: "Friske bier",
    desc: "Robuste bifolk og bedre biehelse gjennom kunnskap, forebygging og gode rutiner.",
    href: "/biehelse",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        <path d="M32 12c-6 0-10 4-10 10s4 8 10 8 10-2 10-8-4-10-10-10z" fill="#FFD93D" stroke="#A86A00" strokeWidth="2" />
        <path d="M22 30v16c0 6 10 12 10 12s10-6 10-12V30" stroke="#F5B400" strokeWidth="3" fill="#FFE9A8" />
        <path d="M32 40c-3 0-4 2-4 4s1 4 4 4 4-2 4-4-1-4-4-4z" fill="#FFB300" />
      </svg>
    ),
  },
  {
    title: "Levende natur",
    desc: "Bedre forhold for bier, humler og pollinatorer gjennom blomsterrike områder og gode habitater.",
    href: "/mat-og-miljo",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        <circle cx="32" cy="34" r="18" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <path d="M32 16c-4 6-4 14 0 20 4-6 4-14 0-20z" fill="#F5B400" />
        <path d="M14 34c6-4 14-4 20 0-6 4-14 4-20 0z" fill="#F5B400" />
        <path d="M50 34c-6-4-14-4-20 0 6 4 14 4 20 0z" fill="#F5B400" />
        <circle cx="32" cy="34" r="5" fill="#D97706" />
      </svg>
    ),
  },
  {
    title: "Kunnskap og deling",
    desc: "Formidling, veiledning og kunnskapsutvikling for birøktere, frivillige og lokalsamfunn.",
    href: "/biehelse",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        <path d="M14 16h36v30H14z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M14 16h36v6H14z" fill="#F5B400" />
        <path d="M32 16v30" stroke="#D97706" strokeWidth="2" />
        <path d="M22 30h6M22 36h6M36 30h6M36 36h6" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="52" r="5" fill="#F5B400" stroke="#D97706" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Sammen for pollinatorene",
    desc: "Lokalt engasjement og samarbeid som gjør en forskjell for bier, humler og naturen.",
    href: "/bli-medlem",
    icon: (
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        <circle cx="22" cy="26" r="9" fill="#F5B400" stroke="#A86A00" strokeWidth="2" />
        <circle cx="42" cy="26" r="9" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <path d="M10 50c0-8 6-14 14-14s14 6 14 14" fill="#F5B400" stroke="#A86A00" strokeWidth="2" />
        <path d="M30 50c0-8 6-14 14-14s14 6 14 14" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        <path d="M32 10v8M28 14h8" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
]

const biehelseTopics = [
  { title: "Forebygging", desc: "God drift, rutiner og oppfølging gir sterkere bifolk og færre tap.", href: "/biehelse" },
  { title: "Bier og pollinatorer", desc: "Lær om honningbier, humler og vilde pollinatorers betydning.", href: "/biehelse" },
  { title: "Naturmangfold", desc: "Blomsterrike områder og gode habitater styrker økosystemene.", href: "/mat-og-miljo" },
  { title: "Kunnskapsdeling", desc: "Vi deler erfaringer og metoder som fungerer lokalt.", href: "/biehelse" },
]

export default function Home() {
  return (
    <main className="flex-1">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0d2e1a] via-[#174B2C] to-[#1a5c36] text-white">
        {/* Honeycomb pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: honeycombPattern, backgroundColor: "transparent" }}
        />
        {/* Radial warm glow */}
        <div className="absolute -right-20 top-10 h-[500px] w-[500px] rounded-full bg-[#F5B400]/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-[#FFD93D]/10 blur-3xl" />

        {/* Flying bees */}
        <FlyingBee className="obno-animate-bee-1 left-0 top-24 opacity-90" size={40} />
        <FlyingBee className="obno-animate-bee-2 right-0 top-40 opacity-80" size={32} delay="2s" />
        <FlyingBee className="obno-animate-bee-1 left-1/2 top-1/2 opacity-70" size={28} delay="4s" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-7">
              <div className="obno-animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#F5B400]/40 bg-[#F5B400]/15 px-4 py-1.5 text-xs font-medium text-[#FFE9A8] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5B400]" />
                For bier, folk og natur i Norge
              </div>

              <h1 className="obno-animate-fade-up text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
                Bedre biehelse.
                <br />
                <span className="obno-shimmer-text">Sterkere natur.</span>
              </h1>

              <p className="obno-animate-fade-up max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Optimal Biehelse Norge (OBNO) er en frivillig organisasjon som jobber
                for robuste bifolk, tryggere økosystemer og mer kunnskap om bier,
                humler og andre pollinatorer.
              </p>

              <div className="obno-animate-fade-up flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/bli-medlem"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F5B400] px-7 text-sm font-bold text-[#1a2e1a] shadow-lg shadow-[#F5B400]/30 transition-all hover:bg-[#FFD93D] hover:shadow-[#F5B400]/50 hover:-translate-y-0.5"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4L12 17l-6.3 4.4L8 14l-6-4.6h7.6z"/></svg>
                  Bli medlem / støtt oss
                </Link>
                <Link
                  href="/biehelse"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10 hover:-translate-y-0.5"
                >
                  Utforsk biehelse
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>

              {/* Trust strip */}
              <div className="obno-animate-fade-up flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-white/60">
                <span className="flex items-center gap-1.5"><span className="text-[#F5B400]">✓</span> Frivillig organisasjon</span>
                <span className="flex items-center gap-1.5"><span className="text-[#F5B400]">✓</span> Lokalt engasjement</span>
                <span className="flex items-center gap-1.5"><span className="text-[#F5B400]">✓</span> Ideelt arbeid</span>
              </div>
            </div>

            {/* Pollen-Pål */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="obno-animate-float relative">
                {/* Glow behind */}
                <div className="absolute inset-0 scale-90 rounded-full bg-[#F5B400]/30 blur-3xl" />
                <PollenPal />
                {/* Floating honey jar */}
                <div className="obno-animate-float-delay absolute -right-2 bottom-8 hidden sm:block">
                  <div className="flex items-center gap-2 rounded-2xl border border-[#F5B400]/40 bg-[#1a2e1a]/80 px-4 py-3 shadow-xl backdrop-blur">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFD93D] to-[#D97706] text-lg">🍯</div>
                    <div>
                      <div className="text-sm font-bold leading-tight">Honning av kvalitet</div>
                      <div className="text-xs text-white/60">Lokalt og naturlig</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <svg className="block w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--background)" />
        </svg>
      </section>

      {/* ===== PROFILE CARDS ===== */}
      <section className="relative -mt-px bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF7E0] to-[#FFE9A8] transition-transform group-hover:scale-110">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">{card.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Les mer
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROSJEKT ===== */}
      <section className="bg-gradient-to-b from-background to-[#FFF7E0]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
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
                <div className="relative min-h-[280px] overflow-hidden sm:min-h-[380px]">
                  <Image
                    src="/prosjekt-hero.png"
                    alt="Vårt første pollinatorprosjekt – bi på prestekrage i blomstereng"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority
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

      {/* ===== BIEHELSE ===== */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
                📚 Kunnskap
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Lær om biehelse
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Vi deler kunnskap om bier, humler og pollinatorer. Små grep i hager,
                parker og kulturlandskap kan gi stor effekt.
              </p>
              <Link
                href="/biehelse"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
              >
                Utforsk biehelse
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {biehelseTopics.map((t, i) => (
                <Reveal key={t.title} delay={i * 100}>
                  <Link
                    href={t.href}
                    className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFF7E0] to-[#FFE9A8] text-xl transition-transform group-hover:scale-110">
                      {["🛡️", "🐝", "🌿", "📖"][i]}
                    </div>
                    <h3 className="text-base font-bold">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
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
