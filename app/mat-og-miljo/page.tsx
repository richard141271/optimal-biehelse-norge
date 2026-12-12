import Image from "next/image"
import Link from "next/link"

export default function MatOgMiljoPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
      <div className="space-y-10">
        <header className="space-y-3">
          <div className="text-sm text-muted-foreground">
            <Link href="/biehelse" className="hover:text-foreground">
              Tilbake til Biehelse
            </Link>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            🌼 Vårt første prosjekt
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Pollinatorbed for bier, humler og naturen
          </p>
        </header>

        {/* HERO IMAGE */}
        <section className="overflow-hidden rounded-3xl border shadow-xl">
          <div className="relative">
            <Image
              src="/prosjekt-hero.png"
              alt="Bi på prestekrage i blomstereng – OBNO sitt første pollinatorprosjekt"
              width={1600}
              height={900}
              className="h-auto w-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-10">
              <div className="text-2xl font-bold text-white drop-shadow-lg sm:text-4xl">
                Sammen for levende natur!
              </div>
            </div>
          </div>
        </section>

        {/* COLLAGE */}
        <section className="overflow-hidden rounded-3xl border shadow-lg">
          <Image
            src="/prosjekt-collage.png"
            alt="OBNO pollinatorprosjekter – Bievenn, Vipps-støtte, Lek-Biens Vokter"
            width={1600}
            height={900}
            className="h-auto w-full object-cover"
          />
        </section>

        {/* GALLERY - REAL PHOTOS FROM THE PROJECT */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            📸 Fra prosjektet
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border shadow-lg">
              <Image
                src="/IMG_4781.JPG"
                alt="Pollinatorbedet ved Fredriksten Festning Camping – oversikt"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border shadow-lg">
              <Image
                src="/IMG_4782.JPG"
                alt="Pollinatorbedet med nyplanter og informasjonsskilt"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border shadow-lg">
              <Image
                src="/IMG_97981.jpg"
                alt="Informasjonsskilt: Bier og Natur – Sammen skaper vi liv"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border shadow-lg">
              <Image
                src="/IMG_98071.jpg"
                alt="Pollinatorbedet i utvikling"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="rounded-3xl border bg-card p-6 text-sm leading-relaxed text-muted-foreground sm:p-10 sm:text-base">
          <div className="space-y-6">
            <p className="text-lg">
              Vi i Optimal Biehelse Norge (OBNO) ønsker å skape levende områder som
              gir mat, ly og trygghet til bier, humler og andre pollinatorer.
              Derfor starter vi nå vårt aller første prosjekt:
            </p>

            <div className="rounded-2xl bg-primary/5 p-5 text-lg font-semibold text-foreground">
              🐝 Et pollinatorbed ved Fredriksten Festning Camping
            </div>

            <p>
              Dette skal bli mer enn bare et blomsterbed. Det skal bli et synlig
              symbol på samarbeid, naturglede og handling.
            </p>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">🌱 Hvorfor gjør vi dette?</h2>
              <p>
                Pollinatorer er avgjørende for naturmangfold, matproduksjon og
                økosystemene våre. Likevel forsvinner stadig flere naturlige
                leveområder. Med små tiltak kan vi gjøre en stor forskjell.
              </p>
              <p>Ved å plante pollinatorvennlige blomster og skape trygge områder for bier og insekter:</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "styrker vi naturen lokalt",
                  "hjelper vi pollinatorene",
                  "skaper vi læring og engasjement",
                  "inspirerer vi andre til å gjøre det samme",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">🌼 Hva skal prosjektet inneholde?</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "pollinatorvennlige blomster og planter",
                  "informasjonsskilt om bier og natur",
                  "frivillig dugnad og lokalt samarbeid",
                  "aktiviteter for barn og familier",
                  "mulighet for videre utvidelse flere steder i Østfold",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-accent">🌿</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">🤝 Dette ønsker vi hjelp til</h2>
              <p>Vi ønsker å samle mennesker, bedrifter og frivillige som vil bidra. Du kan hjelpe ved å:</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "bli medlem",
                  "delta på dugnad",
                  "bidra med blomster, jord eller utstyr",
                  "støtte prosjektet økonomisk",
                  "dele prosjektet videre",
                  "tipse oss om samarbeidspartnere",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary">🤝</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">🌍 Målet vårt</h2>
              <p>
                Dette er bare starten. Målet er å skape mange pollinatorvennlige områder
                i Halden, Fredrikstad og resten av Østfold – og samtidig bygge et sterkt
                fellesskap rundt bier, natur og bærekraft.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/20 p-6 text-center">
              <div className="text-xl font-bold text-foreground">
                💛 Sammen kan vi gjøre en forskjell
              </div>
              <p className="mt-2">Små handlinger i dag kan skape store endringer i morgen.</p>
              <div className="mt-3 text-lg font-semibold text-primary">
                🐝 For biene · 🌼 For naturen · 🌍 For fremtiden
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
