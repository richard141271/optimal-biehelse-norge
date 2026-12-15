"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const TYPE_OPTIONS = [
  "Matvarebutikk",
  "Bakeri",
  "Kafé",
  "Restaurant",
  "Butikk",
  "Dagerhotell",
  "Sykehjem",
  "Barnehage",
  "Skole",
  "Bensinstasjon",
  "Annet",
] as const

function mapsDirectionsUrl(lat: number | null | undefined, lng: number | null | undefined) {
  if (lat == null || lng == null) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(String(lat))},${encodeURIComponent(String(lng))}`
}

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
  last_event_at?: string | null
  last_comment?: string | null
}

type ApiState =
  | { type: "loading" }
  | {
      type: "ready"
      role: string
      email: string
      personLagerId: string
      personLager: Lager | null
      locations: Lager[]
    }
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

export default function HonningeskePage() {
  const router = useRouter()
  const [api, setApi] = useState<ApiState>({ type: "loading" })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  // Deploy-form
  const [depName, setDepName] = useState("")
  const [depType, setDepType] = useState("")
  const [depBoxes, setDepBoxes] = useState(1)
  const [depGlasses, setDepGlasses] = useState(15)
  const [depComment, setDepComment] = useState("")
  const [depLat, setDepLat] = useState<number | null>(null)
  const [depLng, setDepLng] = useState<number | null>(null)
  const [depGpsStatus, setDepGpsStatus] = useState<"idle" | "loading" | "ok" | "fail">("idle")
  const [depFiles, setDepFiles] = useState<File[]>([])
  const depFileRef = useRef<HTMLInputElement>(null)

  // Kontroll-modal
  const [controlLoc, setControlLoc] = useState<Lager | null>(null)
  const [ctrlGlassesLeft, setCtrlGlassesLeft] = useState(0)
  const [ctrlFilledAdded, setCtrlFilledAdded] = useState(0)
  const [ctrlCollected, setCtrlCollected] = useState(0)
  const [ctrlPickedUp, setCtrlPickedUp] = useState(false)
  const [ctrlComment, setCtrlComment] = useState("")
  const [ctrlLat, setCtrlLat] = useState<number | null>(null)
  const [ctrlLng, setCtrlLng] = useState<number | null>(null)
  const [ctrlFiles, setCtrlFiles] = useState<File[]>([])
  const ctrlFileRef = useRef<HTMLInputElement>(null)

  const fetchData = useCallback(async () => {
    setApi({ type: "loading" })
    try {
      const res = await fetch("/api/admin/bie-eske-system", {
        cache: "no-store",
      })
      const json = (await res.json()) as {
        ok?: boolean
        feil?: string
        role?: string
        email?: string
        personLagerId?: string
        lagre?: Lager[]
        locations?: Lager[]
      }
      if (!res.ok || !json.ok) {
        setApi({
          type: "error",
          message: String(json.feil ?? "Ingen tilgang."),
        })
        return
      }
      const lagre = json.lagre ?? []
      const personLagerId = String(json.personLagerId ?? "").trim()
      const personLager =
        lagre.find((l) => String(l.id) === personLagerId) ??
        lagre.find((l) => String(l.kind) === "person") ??
        null
      setApi({
        type: "ready",
        role: String(json.role ?? ""),
        email: String(json.email ?? ""),
        personLagerId,
        personLager,
        locations: (json.locations ?? []).filter((l) => l.active !== false),
      })
    } catch {
      setApi({ type: "error", message: "Kunne ikke hente data." })
    }
  }, [])

  useEffect(() => {
    setTimeout(() => {
      fetchData()
    }, 0)
  }, [fetchData])

  const requestGps = useCallback(
    (
      setLat: (n: number | null) => void,
      setLng: (n: number | null) => void,
      setStatus?: (s: "idle" | "loading" | "ok" | "fail") => void,
    ) => {
      if (!("geolocation" in navigator)) {
        setStatus?.("fail")
        return
      }
      setStatus?.("loading")
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude)
          setLng(pos.coords.longitude)
          setStatus?.("ok")
        },
        () => {
          setStatus?.("fail")
        },
        { enableHighAccuracy: true, timeout: 10000 },
      )
    },
    [],
  )

  const handleDeploy = useCallback(async () => {
    if (api.type !== "ready" || busy) return
    if (!api.personLagerId) {
      setMsg("Fant ikke ditt personlager. Kontakt admin.")
      return
    }
    if (!depName.trim()) {
      setMsg("Skriv inn navn på lokasjonen.")
      return
    }
    if (!depType.trim()) {
      setMsg("Velg type sted.")
      return
    }
    if (depFiles.length === 0) {
      setMsg("Du må ta et bilde av esken før du kan registrere utsetting.")
      return
    }

    setBusy(true)
    setMsg(null)
    try {
      const fd = new FormData()
      fd.set("action", "deploy")
      fd.set("fromPersonId", api.personLagerId)
      fd.set("locationName", depName.trim())
      fd.set("locationType", depType.trim())
      fd.set("boxes", String(depBoxes))
      fd.set("glasses", String(depGlasses))
      if (depComment.trim()) fd.set("comment", depComment.trim())
      if (depLat != null) fd.set("lat", String(depLat))
      if (depLng != null) fd.set("lng", String(depLng))
      for (const f of depFiles) fd.append("images", f)

      const res = await fetch("/api/admin/bie-eske-system", {
        method: "POST",
        body: fd,
      })
      const json = (await res.json()) as { ok?: boolean; feil?: string }
      if (!res.ok || !json.ok) {
        setMsg(String(json.feil ?? "Kunne ikke registrere utsetting."))
      } else {
        setMsg("Utsetting registrert!")
        setDepName("")
        setDepType("")
        setDepBoxes(1)
        setDepGlasses(15)
        setDepComment("")
        setDepLat(null)
        setDepLng(null)
        setDepGpsStatus("idle")
        setDepFiles([])
        if (depFileRef.current) depFileRef.current.value = ""
        fetchData()
      }
    } catch {
      setMsg("Nettverksfeil. Prøv igjen.")
    } finally {
      setBusy(false)
    }
  }, [
    api,
    busy,
    depName,
    depType,
    depBoxes,
    depGlasses,
    depComment,
    depLat,
    depLng,
    depFiles,
    fetchData,
  ])

  const openControl = useCallback((loc: Lager) => {
    setControlLoc(loc)
    const b = loc.balances ?? {}
    setCtrlGlassesLeft(Math.max(0, Math.trunc(Number(b["glass"] ?? 0))))
    setCtrlFilledAdded(0)
    setCtrlCollected(0)
    setCtrlPickedUp(false)
    setCtrlComment("")
    setCtrlLat(null)
    setCtrlLng(null)
    setCtrlFiles([])
    if (ctrlFileRef.current) ctrlFileRef.current.value = ""
  }, [])

  const handleControl = useCallback(async () => {
    if (api.type !== "ready" || busy || !controlLoc) return
    setBusy(true)
    setMsg(null)
    try {
      const fd = new FormData()
      fd.set("action", "control")
      fd.set("locationId", controlLoc.id)
      fd.set("glassesLeft", String(ctrlGlassesLeft))
      fd.set("filledAdded", String(ctrlFilledAdded))
      fd.set("collectedGlasses", String(ctrlCollected))
      fd.set("fromLagerId", api.personLagerId)
      if (ctrlPickedUp) fd.set("pickedUp", "1")
      if (ctrlComment.trim()) fd.set("comment", ctrlComment.trim())
      if (ctrlLat != null) fd.set("lat", String(ctrlLat))
      if (ctrlLng != null) fd.set("lng", String(ctrlLng))
      for (const f of ctrlFiles) fd.append("images", f)

      const res = await fetch("/api/admin/bie-eske-system", {
        method: "POST",
        body: fd,
      })
      const json = (await res.json()) as { ok?: boolean; feil?: string }
      if (!res.ok || !json.ok) {
        setMsg(String(json.feil ?? "Kunne ikke lagre kontroll."))
      } else {
        setMsg("Kontroll lagret!")
        setControlLoc(null)
        fetchData()
      }
    } catch {
      setMsg("Nettverksfeil. Prøv igjen.")
    } finally {
      setBusy(false)
    }
  }, [
    api,
    busy,
    controlLoc,
    ctrlGlassesLeft,
    ctrlFilledAdded,
    ctrlCollected,
    ctrlPickedUp,
    ctrlComment,
    ctrlLat,
    ctrlLng,
    ctrlFiles,
    fetchData,
  ])

  const personBoxes = useMemo(() => {
    if (api.type !== "ready" || !api.personLager) return 0
    return Math.max(
      0,
      Math.trunc(Number(api.personLager.balances?.["bie_eske"] ?? 0)),
    )
  }, [api])

  const personGlasses = useMemo(() => {
    if (api.type !== "ready" || !api.personLager) return 0
    return Math.max(
      0,
      Math.trunc(Number(api.personLager.balances?.["glass"] ?? 0)),
    )
  }, [api])

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">🍯 Honningeske</h1>
          <p className="text-sm text-muted-foreground">
            Dine utsettinger og oppfølging av bie-eskene.
          </p>
        </div>
        <Button variant="secondary" onClick={() => router.push("/min-side")}>
          ← Tilbake
        </Button>
      </div>

      {msg ? (
        <div className="mb-4 rounded-xl border bg-card p-4 text-sm">{msg}</div>
      ) : null}

      {api.type === "loading" ? (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground">
          Laster…
        </div>
      ) : api.type === "error" ? (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground">
          {api.message}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Saldo på personlager */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border bg-card p-4">
              <div className="text-xs text-muted-foreground">Dine esker</div>
              <div className="mt-1 text-2xl font-bold text-[#174B2C]">
                {personBoxes}
              </div>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <div className="text-xs text-muted-foreground">Dine glass</div>
              <div className="mt-1 text-2xl font-bold text-[#F5B400]">
                {personGlasses}
              </div>
            </div>
          </div>

          {/* Ny utsetting */}
          <div className="rounded-xl border bg-card p-5">
            <div className="text-base font-semibold">📍 Ny utsetting</div>
            <p className="text-sm text-muted-foreground">
              Sett ut en ny bie-eske. Eskene trekkes fra ditt lager.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label>Lokasjon</Label>
                <Input
                  value={depName}
                  onChange={(e) => setDepName(e.target.value)}
                  placeholder="F.eks. Rema 1000 Østfoldhallen"
                  className="mt-1"
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Type sted</Label>
                <select
                  value={depType}
                  onChange={(e) => setDepType(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm"
                >
                  <option value="">Velg type sted…</option>
                  {TYPE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Esker</Label>
                <Input
                  type="number"
                  min={0}
                  max={personBoxes}
                  value={String(depBoxes)}
                  onChange={(e) => setDepBoxes(Number(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Glass (start)</Label>
                <Input
                  type="number"
                  min={0}
                  value={String(depGlasses)}
                  onChange={(e) => setDepGlasses(Number(e.target.value))}
                  className="mt-1"
                />
                <div className="mt-1 text-xs text-muted-foreground">
                  Standard: 15 glass per eske.
                </div>
              </div>
              <div className="sm:col-span-2">
                <Label>Kommentar (valgfritt)</Label>
                <Input
                  value={depComment}
                  onChange={(e) => setDepComment(e.target.value)}
                  placeholder="F.eks. Ved inngangen"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Bilde (obligatorisk) + GPS */}
            <div className="mt-4 rounded-xl border border-dashed border-[#174B2C]/40 bg-[#174B2C]/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Label className="text-[#174B2C]">
                    📸 Bilde av esken <span className="text-red-600">*</span>
                  </Label>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Obligatorisk. Ta bilde av esken på stedet. GPS-posisjonen
                    hentes automatisk.
                  </div>
                </div>
                <input
                  ref={depFileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? [])
                    setDepFiles(files)
                    // Hent GPS automatisk når bilde tas/lastes opp
                    if (files.length > 0 && depLat == null) {
                      requestGps(setDepLat, setDepLng, setDepGpsStatus)
                    }
                  }}
                  className="text-sm"
                />
              </div>
              {depFiles.length > 0 ? (
                <div className="mt-2 text-xs text-muted-foreground">
                  {depFiles.length} bilde{depFiles.length > 1 ? "r" : ""} valgt
                </div>
              ) : null}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => requestGps(setDepLat, setDepLng, setDepGpsStatus)}
                  disabled={depGpsStatus === "loading"}
                >
                  {depGpsStatus === "loading"
                    ? "📍 Henter GPS…"
                    : depLat != null
                      ? `📍 GPS: ${depLat.toFixed(4)}, ${depLng?.toFixed(4)}`
                      : depGpsStatus === "fail"
                        ? "📍 GPS feilet – prøv igjen"
                        : "📍 Hent GPS"}
                </Button>
                {depLat != null ? (
                  <span className="text-xs text-green-700">
                    GPS-posisjon lagret.
                  </span>
                ) : depGpsStatus === "fail" ? (
                  <span className="text-xs text-amber-700">
                    Kunne ikke hente GPS. Trykk &ldquo;Hent GPS&rdquo; for å prøve igjen.
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <Button
                onClick={handleDeploy}
                disabled={busy || !depName.trim() || !depType.trim() || depFiles.length === 0}
                className="w-full bg-[#174B2C] hover:bg-[#0d2818] text-white"
              >
                {busy ? "Registrerer…" : "📍 Registrer utsetting"}
              </Button>
            </div>
          </div>

          {/* Lokasjoner */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold">
                Dine lokasjoner ({api.locations.length})
              </h2>
            </div>
            {api.locations.length === 0 ? (
              <div className="rounded-xl border border-dashed bg-card p-8 text-center text-muted-foreground">
                Du har ingen utsettinger ennå. Registrer din første utsetting
                ovenfor.
              </div>
            ) : (
              <div className="space-y-3">
                {api.locations.map((loc) => {
                  const b = loc.balances ?? {}
                  const boxes = Math.max(
                    0,
                    Math.trunc(Number(b["bie_eske"] ?? 0)),
                  )
                  const glass = Math.max(
                    0,
                    Math.trunc(Number(b["glass"] ?? 0)),
                  )
                  const dirUrl = mapsDirectionsUrl(loc.lat, loc.lng)
                  return (
                    <div
                      key={loc.id}
                      className="rounded-xl border bg-card p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-base font-semibold">
                            {String(loc.name ?? "")}
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">
                            {String(loc.location_type ?? "").trim() ||
                              "Ukjent type"}{" "}
                            · {boxes} esker · {glass} glass
                          </div>
                          {dirUrl ? (
                            <a
                              href={dirUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#174B2C] hover:underline"
                            >
                              🧭 Veivisning til esken
                            </a>
                          ) : loc.address ? (
                            <div className="mt-1 text-xs text-muted-foreground">
                              {String(loc.address).trim()}
                            </div>
                          ) : null}
                          {loc.last_comment ? (
                            <div className="mt-2 text-sm">
                              {String(loc.last_comment).trim()}
                            </div>
                          ) : null}
                          <div className="mt-1 text-xs text-muted-foreground">
                            Sist oppdatert: {formatWhen(loc.updated_at)}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <Button
                          type="button"
                          onClick={() => openControl(loc)}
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
          </div>
        </div>
      )}

      {/* Kontroll-modal */}
      {controlLoc ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => !busy && setControlLoc(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 bg-gradient-to-br from-[#174B2C] to-[#0d2818] p-5 text-white">
              <div>
                <div className="text-lg font-bold">
                  📋 Kontroll: {String(controlLoc.name ?? "")}
                </div>
                <div className="text-sm text-white/80">
                  {String(controlLoc.location_type ?? "").trim() || "Ukjent type"}
                </div>
                {mapsDirectionsUrl(controlLoc.lat, controlLoc.lng) ? (
                  <a
                    href={mapsDirectionsUrl(controlLoc.lat, controlLoc.lng) ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-white underline"
                  >
                    🧭 Veivisning til esken
                  </a>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => !busy && setControlLoc(null)}
                className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-sm font-medium hover:bg-white/25"
              >
                Lukk
              </button>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
              <div>
                <Label>Glass igjen på lokasjonen</Label>
                <Input
                  type="number"
                  min={0}
                  value={String(ctrlGlassesLeft)}
                  onChange={(e) => setCtrlGlassesLeft(Number(e.target.value))}
                  className="mt-1 text-lg font-bold"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label>Fylle på glass (fra ditt lager)</Label>
                  <Input
                    type="number"
                    min={0}
                    value={String(ctrlFilledAdded)}
                    onChange={(e) => setCtrlFilledAdded(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Hente inn glass (til ditt lager)</Label>
                  <Input
                    type="number"
                    min={0}
                    value={String(ctrlCollected)}
                    onChange={(e) => setCtrlCollected(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
              </div>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={ctrlPickedUp}
                  onChange={(e) => setCtrlPickedUp(e.target.checked)}
                  className="h-5 w-5"
                />
                <span className="text-sm">
                  Hente inn eske(r) fra lokasjonen (til ditt lager)
                </span>
              </label>
              <div>
                <Label>Kommentar (valgfritt)</Label>
                <Textarea
                  value={ctrlComment}
                  onChange={(e) => setCtrlComment(e.target.value)}
                  placeholder="F.eks. Eske ser bra ut, ingen skader"
                  className="mt-1"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => requestGps(setCtrlLat, setCtrlLng)}
                >
                  {ctrlLat != null ? `📍 GPS: ${ctrlLat.toFixed(4)}` : "📍 Legg til GPS"}
                </Button>
                <input
                  ref={ctrlFileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? [])
                    setCtrlFiles(files)
                    if (files.length > 0 && ctrlLat == null) {
                      requestGps(setCtrlLat, setCtrlLng)
                    }
                  }}
                  className="text-sm"
                />
              </div>
            </div>

            <div className="border-t bg-muted/30 p-4">
              <Button
                onClick={handleControl}
                disabled={busy}
                className="w-full bg-[#174B2C] hover:bg-[#0d2818] text-white"
              >
                {busy ? "Lagrer…" : "✅ Lagre kontroll"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  )
}
