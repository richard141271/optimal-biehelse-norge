"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Lager = {
  id: string
  kind?: string | null
  name?: string | null
  balances?: Record<string, number> | null
}

type MedlemPersonlager = {
  id: string
  userId?: string | null
  navn?: string | null
  epost?: string | null
  role?: string | null
  lagerId: string
  balances?: Record<string, number> | null
}

type ApiState =
  | { type: "loading" }
  | {
      type: "ready"
      role: string
      lagre: Lager[]
      members: MedlemPersonlager[]
      mainLagerId: string
      mainLagerName: string
      mainLagerBoxes: number
    }
  | { type: "error"; message: string }

const ACCESS_ROLE = "birokter"
const DEFAULT_BOXES = 5

export default function GiTilgangPage() {
  const router = useRouter()
  const [api, setApi] = useState<ApiState>({ type: "loading" })
  const [selectedMemberId, setSelectedMemberId] = useState("")
  const [grantAccess, setGrantAccess] = useState(true)
  const [boxes, setBoxes] = useState(DEFAULT_BOXES)
  const [glasses, setGlasses] = useState(0)
  const [note, setNote] = useState("")
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [query, setQuery] = useState("")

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
        lagre?: Lager[]
        members?: MedlemPersonlager[]
      }
      if (!res.ok || !json.ok) {
        setApi({
          type: "error",
          message: String(json.feil ?? "Kunne ikke hente oversikt."),
        })
        return
      }
      const main = (json.lagre ?? []).find(
        (l) => String(l.kind ?? "") === "main",
      )
      const mainBalances = main?.balances ?? {}
      setApi({
        type: "ready",
        role: String(json.role ?? ""),
        lagre: json.lagre ?? [],
        members: json.members ?? [],
        mainLagerId: String(main?.id ?? ""),
        mainLagerName: String(main?.name ?? "Hovedlager"),
        mainLagerBoxes: Math.max(
          0,
          Math.trunc(Number(mainBalances["bie_eske"] ?? 0)),
        ),
      })
    } catch {
      setApi({ type: "error", message: "Kunne ikke hente oversikt." })
    }
  }, [])

  useEffect(() => {
    setTimeout(() => {
      fetchData()
    }, 0)
  }, [fetchData])

  const filteredMembers = useMemo(() => {
    if (api.type !== "ready") return []
    const q = query
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
    return api.members.filter((m) => {
      if (!q) return true
      const name = String(m.navn ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
      const email = String(m.epost ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
      return name.includes(q) || email.includes(q)
    })
  }, [api, query])

  const selectedMember = useMemo(() => {
    if (api.type !== "ready") return null
    return api.members.find((m) => m.id === selectedMemberId) ?? null
  }, [api, selectedMemberId])

  const selectedMemberHasAccess = useMemo(() => {
    if (!selectedMember) return false
    const role = String(selectedMember.role ?? "").trim().toLowerCase()
    return role !== "" && role !== "user"
  }, [selectedMember])

  const handleExecute = useCallback(async () => {
    if (api.type !== "ready" || busy) return
    if (!selectedMember) {
      setMsg("Velg et medlem først.")
      return
    }
    if (!api.mainLagerId) {
      setMsg("Fant ikke hovedlager. Opprett hovedlager først.")
      return
    }
    const numBoxes = Math.max(0, Math.trunc(Number(boxes) || 0))
    const numGlasses = Math.max(0, Math.trunc(Number(glasses) || 0))
    if (!grantAccess && numBoxes <= 0 && numGlasses <= 0) {
      setMsg("Velg minst én handling: gi tilgang eller flytt varer.")
      return
    }
    if (numBoxes > api.mainLagerBoxes) {
      setMsg(
        `Ikke nok esker på hovedlager. Der finnes ${api.mainLagerBoxes} esker, du prøver å flytte ${numBoxes}.`,
      )
      return
    }

    setBusy(true)
    setMsg(null)
    const results: string[] = []

    // 1. Gi tilgang (endre rolle til birokter)
    if (grantAccess) {
      try {
        const res = await fetch("/api/admin/medlemmer", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            medlemId: selectedMember.id,
            role: ACCESS_ROLE,
          }),
        })
        const json = (await res.json()) as { ok?: boolean; feil?: string }
        if (!res.ok || !json.ok) {
          results.push(
            `Tilgang: FEIL – ${String(json.feil ?? "Kunne ikke gi tilgang. (Krever superadmin-rettigheter.)")}`,
          )
        } else {
          results.push("Tilgang: ✅ Gitt (rolle: birokter)")
        }
      } catch {
        results.push("Tilgang: FEIL – nettverksfeil")
      }
    }

    // 2. Flytt varer fra hovedlager til personlager
    if (numBoxes > 0 || numGlasses > 0) {
      try {
        const fd = new FormData()
        fd.set("action", "transfer")
        fd.set("fromId", api.mainLagerId)
        fd.set("toId", selectedMember.lagerId)
        fd.set("boxes", String(numBoxes))
        fd.set("glasses", String(numGlasses))
        if (note.trim()) fd.set("note", note.trim())
        const res = await fetch("/api/admin/bie-eske-system", {
          method: "POST",
          body: fd,
        })
        const json = (await res.json()) as { ok?: boolean; feil?: string }
        if (!res.ok || !json.ok) {
          results.push(
            `Flytt varer: FEIL – ${String(json.feil ?? "Kunne ikke flytte.")}`,
          )
        } else {
          results.push(
            `Flytt varer: ✅ ${numBoxes} esker, ${numGlasses} glass flyttet til ${selectedMember.navn ?? selectedMember.epost ?? "medlem"}`,
          )
        }
      } catch {
        results.push("Flytt varer: FEIL – nettverksfeil")
      }
    }

    setBusy(false)
    setMsg(results.join("\n"))

    // Refresh dersom alt gikk bra
    const allOk = results.every((r) => r.includes("✅"))
    if (allOk) {
      setTimeout(() => {
        setSelectedMemberId("")
        setBoxes(DEFAULT_BOXES)
        setGlasses(0)
        setNote("")
        fetchData()
      }, 1500)
    }
  }, [api, busy, boxes, glasses, grantAccess, note, selectedMember, fetchData])

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">🤝 Gi medlem tilgang</h1>
          <p className="text-sm text-muted-foreground">
            Gi medlem rolle som birøkter og flytt esker fra hovedlager.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => router.push("/admin/bie-eske-system")}
        >
          ← Tilbake
        </Button>
      </div>

      {msg ? (
        <div className="mb-4 whitespace-pre-wrap rounded-xl border bg-card p-4 text-sm">
          {msg}
        </div>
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
          {/* Velg medlem */}
          <div className="rounded-xl border bg-card p-5">
            <Label className="text-sm font-medium">
              Velg medlem
            </Label>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="🔍 Søk på navn eller e-post"
              className="mt-2 h-12 text-base"
            />
            <div className="mt-3 max-h-64 overflow-auto rounded-lg border bg-background">
              {filteredMembers.length === 0 ? (
                <div className="p-4 text-sm text-muted-foreground">
                  Ingen medlemmer funnet.
                </div>
              ) : (
                filteredMembers.map((m) => {
                  const isSelected = m.id === selectedMemberId
                  const hasAccess =
                    String(m.role ?? "").trim().toLowerCase() !== "" &&
                    String(m.role ?? "").trim().toLowerCase() !== "user"
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMemberId(m.id)}
                      className={`flex w-full items-center justify-between gap-3 border-b p-3 text-left transition-colors last:border-b-0 ${
                        isSelected
                          ? "bg-primary/10"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {String(m.navn ?? m.epost ?? "Ukjent")}
                        </div>
                        {m.epost && m.navn ? (
                          <div className="truncate text-xs text-muted-foreground">
                            {m.epost}
                          </div>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {hasAccess ? (
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                            Har tilgang
                          </span>
                        ) : null}
                        <div
                          className={`flex h-5 w-5 items-center justify-center rounded border-2 ${
                            isSelected
                              ? "border-primary bg-primary"
                              : "border-muted-foreground/40"
                          }`}
                        >
                          {isSelected ? (
                            <svg
                              className="h-3 w-3 text-primary-foreground"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <path
                                d="M5 12l5 5L20 7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : null}
                        </div>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </div>

          {/* Valgt medlem – handlinger */}
          {selectedMember ? (
            <div className="space-y-5">
              <div className="rounded-xl border bg-card p-5">
                <div className="text-sm font-medium">
                  Valgt medlem:{" "}
                  <span className="font-bold">
                    {String(selectedMember.navn ?? selectedMember.epost ?? "Ukjent")}
                  </span>
                  {selectedMemberHasAccess ? (
                    <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                      Har allerede tilgang
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Gi tilgang */}
              <div className="rounded-xl border bg-card p-5">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={grantAccess}
                    onChange={(e) => setGrantAccess(e.target.checked)}
                    className="mt-1 h-5 w-5"
                  />
                  <div>
                    <div className="font-medium">Gi tilgang til bie-eske-systemet</div>
                    <div className="text-sm text-muted-foreground">
                      Setter rollen til «Birøkter» som gir tilgang til å sette ut
                      esker og gjøre oppfølging.
                    </div>
                  </div>
                </label>
              </div>

              {/* Flytt varer */}
              <div className="rounded-xl border bg-card p-5">
                <div className="text-sm font-medium">
                  Flytt varer fra {api.mainLagerName}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Saldo på hovedlager: {api.mainLagerBoxes} esker
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Antall esker</Label>
                    <Input
                      type="number"
                      value={String(boxes)}
                      onChange={(e) => setBoxes(Number(e.target.value))}
                      min={0}
                      max={api.mainLagerBoxes}
                      className="mt-1 h-12 text-lg font-bold"
                    />
                  </div>
                  <div>
                    <Label>Antall glass (løse)</Label>
                    <Input
                      type="number"
                      value={String(glasses)}
                      onChange={(e) => setGlasses(Number(e.target.value))}
                      min={0}
                      className="mt-1 h-12 text-lg font-bold"
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <Label>Notat (valgfri)</Label>
                  <Input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="F.eks. Utstyr for nye lokasjoner"
                    className="mt-1"
                  />
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  Flytter fra <strong>{api.mainLagerName}</strong> til personlageret
                  til{" "}
                  <strong>
                    {String(selectedMember.navn ?? selectedMember.epost ?? "medlem")}
                  </strong>
                  .
                </div>
              </div>

              <Button
                onClick={handleExecute}
                disabled={busy}
                className="w-full h-12 text-base bg-green-600 hover:bg-green-700 text-white"
              >
                {busy ? "Utfører…" : "✅ Utfør"}
              </Button>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed bg-card p-8 text-center text-muted-foreground">
              Velg et medlem fra listen ovenfor for å gi tilgang og flytte esker.
            </div>
          )}
        </div>
      )}
    </main>
  )
}
