"use client"

import { useEffect, useMemo, useRef, useState } from "react"

export type SelectOption = {
  id: string
  name: string
  subtitle?: string
  group: string
}

type Props = {
  value: string
  onChange: (id: string) => void
  options: SelectOption[]
  placeholder?: string
  label?: string
  /** Maks antall synlige resultater per gruppe etter søk */
  maxPerGroup?: number
  /** Sorter alfabetisk innen hver gruppe (default true) */
  sortAlpha?: boolean
  disabled?: boolean
}

const GROUP_ORDER = ["main", "person", "location"]

const GROUP_LABELS: Record<string, string> = {
  main: "🏭 Hovedlager",
  person: "👤 Medlemmer",
  location: "🏪 Butikker & lokasjoner",
}

function groupLabel(group: string) {
  return GROUP_LABELS[group] ?? group
}

function normalize(v: string) {
  return v
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
}

export function WarehouseSelect({
  value,
  onChange,
  options,
  placeholder = "Velg…",
  label,
  maxPerGroup = 50,
  sortAlpha = true,
  disabled,
}: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Lukk ved klikk utenfor
  useEffect(() => {
    if (!open) return
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [open])

  // Fokus søkefeltet når det åpnes
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0)
    } else {
      setTimeout(() => setQuery(""), 0)
    }
  }, [open])

  const selected = useMemo(
    () => options.find((o) => o.id === value) ?? null,
    [options, value],
  )

  const grouped = useMemo(() => {
    const q = normalize(query)
    const map = new Map<string, SelectOption[]>()

    for (const o of options) {
      if (q) {
        const haystack = normalize(
          `${o.name} ${o.subtitle ?? ""} ${o.group}`,
        )
        if (!haystack.includes(q)) continue
      }
      const arr = map.get(o.group) ?? []
      arr.push(o)
      map.set(o.group, arr)
    }

    // Sorter alfabetisk innen hver gruppe
    if (sortAlpha) {
      for (const arr of map.values()) {
        arr.sort((a, b) => a.name.localeCompare(b.name, "no"))
      }
    }

    // Sorter gruppene i riktig rekkefølge og begrens antall per gruppe
    const sortedGroups = Array.from(map.entries()).sort(([a], [b]) => {
      const ai = GROUP_ORDER.indexOf(a)
      const bi = GROUP_ORDER.indexOf(b)
      if (ai === -1 && bi === -1) return a.localeCompare(b)
      if (ai === -1) return 1
      if (bi === -1) return -1
      return ai - bi
    })

    return sortedGroups.map(([group, items]) => ({
      group,
      items: items.slice(0, maxPerGroup),
      total: items.length,
    }))
  }, [options, query, maxPerGroup, sortAlpha])

  const totalShown = grouped.reduce((s, g) => s + g.items.length, 0)
  const totalFiltered = grouped.reduce((s, g) => s + g.total, 0)

  return (
    <div className="relative" ref={ref}>
      {label ? (
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm text-left transition-colors hover:bg-muted/40 focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="truncate">
          {selected ? (
            <>
              <span className="font-medium">{selected.name}</span>
              {selected.subtitle ? (
                <span className="text-muted-foreground">
                  {" "}
                  ({selected.subtitle})
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M6 9l6 6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-lg border bg-background shadow-xl">
          <div className="border-b p-2">
            <div className="relative">
              <svg
                className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Søk…"
                className="h-9 w-full rounded-md border bg-background pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {totalShown === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">
                Ingen treff.
              </div>
            ) : (
              grouped.map((g) => (
                <div key={g.group}>
                  <div className="sticky top-0 bg-muted/80 px-3 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur">
                    {groupLabel(g.group)}
                    {g.total > g.items.length ? (
                      <span className="ml-1 font-normal">
                        (viser {g.items.length} av {g.total})
                      </span>
                    ) : (
                      <span className="ml-1 font-normal">({g.total})</span>
                    )}
                  </div>
                  {g.items.map((o) => {
                    const isSel = o.id === value
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => {
                          onChange(o.id)
                          setOpen(false)
                        }}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-accent ${
                          isSel ? "bg-accent/60 font-medium" : ""
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">{o.name}</span>
                          {o.subtitle ? (
                            <span className="block truncate text-xs text-muted-foreground">
                              {o.subtitle}
                            </span>
                          ) : null}
                        </span>
                        {isSel ? (
                          <svg
                            className="h-4 w-4 shrink-0 text-primary"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path
                              d="M5 12l5 5L20 7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>

          {totalFiltered > 0 ? (
            <div className="border-t bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
              {totalFiltered} treff{totalFiltered > totalShown ? ` – søk for å begrense` : ""}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
