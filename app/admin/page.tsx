"use client"

import Link from "next/link"
import { InstallApp } from "@/components/pwa/install-app"

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Oversikt</h1>
          <p className="text-muted-foreground">
            Administrer medlemsregister, prosjekter, regnskap, loddsalg og skrapelodd.
          </p>
        </div>
        <InstallApp />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/medlemmer"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">Medlemsregister</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Søk, filtrer og få oversikt over registreringer.
          </div>
        </Link>
        <Link
          href="/admin/prosjekter"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">Prosjekter</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Se innsendte prosjektforslag fra medlemmer.
          </div>
        </Link>
        <Link
          href="/admin/regnskap"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">Regnskap</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Registrer inntekter/utgifter og legg ved bilag.
          </div>
        </Link>
        <Link
          href="/admin/lodd"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">Loddsalg</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Administrer premiearkiv, lotteri og trekking.
          </div>
        </Link>
        <Link
          href="/admin/bie-eske-system"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">📦 Bie-Eske System</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Lager · personlager · lokasjoner · oppfølging.
          </div>
        </Link>
        <Link
          href="/admin/media-bibliotek"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">🖼️ Felles bildebibliotek</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Bilder og videoer · last opp · søk · last ned.
          </div>
        </Link>
        <Link
          href="/admin/butikkpartner"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">🤝 Sponsor / Butikkpartner</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Rediger Butikkpartner-siden og Bievenn-avtalen.
          </div>
        </Link>
        <Link
          href="/admin/julekalender"
          className="rounded-xl border bg-card p-5 hover:bg-muted/40"
        >
          <div className="text-sm font-medium">🎄 Julekalender</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Administrer julekalenderen, premier og luker.
          </div>
        </Link>
      </div>
    </div>
  )
}
