"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Lager = {
  id: string
  kind?: string | null
  name?: string | null
  location_type?: string | null
  address?: string | null
  lat?: number | null
  lng?: number | null
  responsible_lager_id?: string | null
  updated_at?: string | null
  active?: boolean | null
  balances?: Record<string, number> | null
  last_comment?: string | null
}

type ApiState =
  | { type: "loading" }
  | { type: "ready"; locations: Lager[]; responsibleNames: Map<string, string> }
  | { type: "error"; message: string }

function formatWhen(iso?: string | null) {
  const s = String(iso ?? "").trim()
  if (!s) return ""
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleString("no-NO", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// Haversine avstand i meter
function distanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
) {
  const R = 6371000
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function formatDistance(m: number) {
  if (m < 1000) return `${Math.round(m)} m`
  return `${(m / 1000).toFixed(1)} km`
}

export default function KontrollPage() {
  const router = useRouter()
  const [api, setApi] = useState<ApiState>({ type: "loading" })
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(null)
  const [gpsStatus, setGpsStatus] = useState<"idle" | "loading" | "ok" | "fail">(
    "idle",
  )
  const [query, setQuery] = useState("")
  const [busy, setBusy] = useState(false)

  const fetchData = useCallback(async () => {
    setApi({ type: "loading" })
    try {
      const res = await fetch("/api/admin/bie-eske-system", {
        cache: "no-store",
      })
      const json = (await res.json()) as {
        ok?: boolean
        feil?: string
        locations?: Lager[]
        lagre?: Lager[]
      }
      if (!res.ok || !json.ok) {
        setApi({
          type: "error",
          message: String(json.feil ?? "Kunne ikke hente lokasjoner."),
        })
        return
      }
      const responsibleNames = new Map<string, string>()
      for (const l of json.lagre ?? []) {
        const id = String(l.id ?? "").trim()
        const name = String(l.name ?? "").trim()
        if (id && name) responsibleNames.set(id, name)
      }
      setApi({
        type: "ready",
        locations: (json.locations ?? []).filter((l) => l.active !== false),
        responsibleNames,
      })
    } catch {
      setApi({ type: "error", message: "Kunne ikke hente lokasjoner." })
    }
  }, [])

  useEffect(() => {
    setTimeout(() => {
      fetchData()
    }, 0)
  }, [fetchData])

  const requestGps = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setGpsStatus("fail")
      return
    }
    setGpsStatus("loading")
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGps({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        })
        setGpsStatus("ok")
      },
      () => {
        setGps(null)
        setGpsStatus("fail")
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30_000 },
    )
  }, [])

  // Prøv å hente GPS automatisk ved lasting
  useEffect(() => {
    setTimeout(() => {
      requestGps()
    }, 0)
  }, [requestGps])

  const filteredSortedLocations = useMemo(() => {
    if (api.type !== "ready") return [] as Array<Lager & { dist?: number }>

    const normalize = (v: string) =>
      v
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")

    const q = normalize(query.trim())

    const withDist = api.locations.map((l) => {
      let dist: number | undefined
      if (gps && l.lat != null && l.lng != null) {
        dist = distanceMeters(gps.lat, gps.lng, l.lat, l.lng)
      }
      return { ...l, dist }
    })

    const filtered = withDist.filter((l) => {
      if (!q) return true
      const name = normalize(String(l.name ?? ""))
      const addr = normalize(String(l.address ?? ""))
      const type = normalize(String(l.location_type ?? ""))
      const comm = normalize(String(l.last_comment ?? ""))
      const resp = normalize(
        api.responsibleNames.get(
          String(l.responsible_lager_id ?? "").trim(),
        ) ?? "",
      )
      return (
        name.includes(q) ||
        addr.includes(q) ||
        type.includes(q) ||
        comm.includes(q) ||
        resp.includes(q)
      )
    })

    // Sorter: først de med GPS-avstand (nærmest først), deretter navn
    filtered.sort((a, b) => {
      if (a.dist != null && b.dist != null) return a.dist - b.dist
      if (a.dist != null) return -1
      if (b.dist != null) return 1
      return String(a.name ?? "").localeCompare(String(b.name ?? ""), "no")
    })

    return filtered
  }, [api, gps, query])

  const openControl = (id: string) => {
    setBusy(true)
    router.push(`/admin/bie-eske-system?kontroll=${encodeURIComponent(id)}`)
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">📋 Kontroll av lokasjoner</h1>
          <p className="text-sm text-muted-foreground">
            Finn nærmeste lokasjon med GPS, eller søk på sted.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => router.push("/admin/bie-eske-system")}
        >
          ← Tilbake
        </Button>
      </div>

      {/* GPS status */}
      <div className="mb-4 rounded-xl border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <div className="text-sm font-medium">GPS-posisjon</div>
            <div className="mt-1 text-sm text-muted-foreground">
              {gpsStatus === "loading"
                ? "Henter posisjon…"
                : gpsStatus === "ok" && gps
                  ? `${gps.lat.toFixed(5)}, ${gps.lng.toFixed(5)}`
                  : gpsStatus === "fail"
                    ? "Kunne ikke hente GPS – bruk søk nedenfor"
                    : "Ikke hentet"}
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={requestGps}
            disabled={gpsStatus === "loading"}
          >
            {gpsStatus === "loading" ? "Henter…" : "↻ Oppdater GPS"}
          </Button>
        </div>
      </div>

      {/* Søk */}
      <div className="mb-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Søk på lokasjon, adresse, type sted eller ansvarlig"
          className="h-12 text-base"
        />
      </div>

      {/* Resultater */}
      {api.type === "loading" ? (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground">
          Laster lokasjoner…
        </div>
      ) : api.type === "error" ? (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground">
          {api.message}
        </div>
      ) : filteredSortedLocations.length === 0 ? (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground">
          Ingen lokasjoner funnet.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-muted-foreground">
            Viser {filteredSortedLocations.length} lokasjon
            {filteredSortedLocations.length === 1 ? "" : "er"}
            {gps && gpsStatus === "ok" ? " — sortert etter avstand" : ""}
          </div>
          {filteredSortedLocations.map((l) => {
            const b = l.balances ?? {}
            const boxes = Math.max(
              0,
              Math.trunc(Number(b["bie_eske"] ?? 0)),
            )
            const glass = Math.max(
              0,
              Math.trunc(Number(b["glass"] ?? 0)),
            )
            const respId = String(l.responsible_lager_id ?? "").trim()
            const respName = respId
              ? api.responsibleNames.get(respId) ?? "—"
              : "—"
            return (
              <div
                key={l.id}
                className="rounded-xl border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="truncate text-base font-semibold">
                        {String(l.name ?? "")}
                      </div>
                      {l.dist != null ? (
                        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          📍 {formatDistance(l.dist)}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {String(l.location_type ?? "").trim() ||
                        "Ukjent type"}{" "}
                      · {boxes} esker · {glass} glass
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {respName}
                      {l.address ? ` · ${String(l.address).trim()}` : ""}
                    </div>
                    {l.last_comment ? (
                      <div className="mt-2 text-sm">
                        {String(l.last_comment).trim()}
                      </div>
                    ) : null}
                    <div className="mt-1 text-xs text-muted-foreground">
                      Sist oppdatert: {formatWhen(l.updated_at)}
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <Button
                    type="button"
                    onClick={() => openControl(l.id)}
                    disabled={busy}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    📋 KONTROLL
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
