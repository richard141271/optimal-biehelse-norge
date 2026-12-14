"use client"

import { useEffect, useRef, useState } from "react"

type Platform = "ios" | "android" | "desktop" | "unknown"

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "unknown"
  const ua = navigator.userAgent || ""
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios"
  if (/Android/i.test(ua)) return "android"
  if (/Mac|Win|Linux/i.test(ua)) return "desktop"
  return "unknown"
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false
  const mq = window.matchMedia?.("(display-mode: standalone)").matches
  // @ts-expect-error navigator.standalone er iOS Safari
  const navStandalone = typeof navigator !== "undefined" ? navigator.standalone : false
  return Boolean(mq || navStandalone)
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function InstallApp() {
  const [installed, setInstalled] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [platform, setPlatform] = useState<Platform>("unknown")
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    const id = setTimeout(() => {
      setInstalled(isStandalone())
      setPlatform(detectPlatform())
    }, 0)

    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      deferredPromptRef.current = e as BeforeInstallPromptEvent
    }
    const onInstalled = () => {
      setInstalled(true)
      deferredPromptRef.current = null
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall)
    window.addEventListener("appinstalled", onInstalled)

    // Hvis appen åpnes i standalone-modus, marker som installert
    const mq = window.matchMedia?.("(display-mode: standalone)")
    const onChange = () => setInstalled(isStandalone())
    mq?.addEventListener?.("change", onChange)

    return () => {
      clearTimeout(id)
      window.removeEventListener("beforeinstallprompt", onBeforeInstall)
      window.removeEventListener("appinstalled", onInstalled)
      mq?.removeEventListener?.("change", onChange)
    }
  }, [])

  const handleClick = async () => {
    // Hvis nettleseren tilbyr native install-prompt (Android/Chrome), bruk den
    const prompt = deferredPromptRef.current
    if (prompt) {
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome === "accepted") {
        setInstalled(true)
      }
      deferredPromptRef.current = null
      return
    }
    // Ellers: vis manuell veiledning (iOS, eller allerede åpnet i nettleser)
    setShowGuide(true)
  }

  // Ikke vis knappen hvis appen allerede er installert og kjøres i standalone
  if (installed) return null

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#174B2C] to-[#0d2818] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M12 3v12m0 0 4-4m-4 4-4-4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Last ned app
      </button>

      {showGuide ? (
        <InstallGuide
          platform={platform}
          onClose={() => setShowGuide(false)}
          onChangePlatform={setPlatform}
        />
      ) : null}
    </>
  )
}

function InstallGuide({
  platform,
  onClose,
  onChangePlatform,
}: {
  platform: Platform
  onClose: () => void
  onChangePlatform: (p: Platform) => void
}) {
  const steps =
    platform === "ios" ? iosSteps : platform === "android" ? androidSteps : androidSteps

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 bg-gradient-to-br from-[#174B2C] to-[#0d2818] p-5 text-white">
          <div>
            <div className="text-lg font-bold">Last ned appen</div>
            <div className="text-sm text-white/80">
              Få OBNO som en ekte app på telefonen din
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-sm font-medium hover:bg-white/25"
          >
            Lukk
          </button>
        </div>

        {/* Platform toggle */}
        <div className="flex gap-2 border-b p-3">
          <PlatformButton
            active={platform === "ios"}
            onClick={() => onChangePlatform("ios")}
            label="🍎 iPhone"
          />
          <PlatformButton
            active={platform === "android"}
            onClick={() => onChangePlatform("android")}
            label="🤖 Android"
          />
        </div>

        {/* Steps */}
        <div className="max-h-[60vh] space-y-3 overflow-y-auto p-5">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-xl border bg-muted/30 p-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#174B2C] text-sm font-bold text-white">
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-2xl">{step.emoji}</div>
                <div className="mt-1 font-medium text-foreground">
                  {step.title}
                </div>
                {step.detail ? (
                  <div className="mt-0.5 text-sm text-muted-foreground">
                    {step.detail}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t bg-muted/30 p-4 text-center">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-[#174B2C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0d2818]"
          >
            Forstått!
          </button>
          <div className="mt-2 text-xs text-muted-foreground">
            Appen tar bare noen sekunder å legge til og tar nesten ingen plass.
          </div>
        </div>
      </div>
    </div>
  )
}

function PlatformButton({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-[#174B2C] text-white"
          : "border bg-background text-muted-foreground hover:bg-muted"
      }`}
    >
      {label}
    </button>
  )
}

const iosSteps = [
  {
    emoji: "🧭",
    title: "Åpne i Safari",
    detail:
      "Sørg for at du besøker obno.no i Safari-nettleseren (ikke Chrome eller andre apper).",
  },
  {
    emoji: "⬆️",
    title: "Trykk på Del-knappen",
    detail:
      "Den ligger nederst i Safari og ser ut som en firkant med en pil oppover.",
  },
  {
    emoji: "➕",
    title: "Velg «Legg til på hjemmskjerm»",
    detail: "Rull litt ned i menyen til du finner valget.",
  },
  {
    emoji: "✅",
    title: "Trykk «Legg til»",
    detail:
      "Appen ligger nå på hjemmskjermen din, akkurat som andre apps. Du kan logge inn og bruke den som vanlig.",
  },
]

const androidSteps = [
  {
    emoji: "🧭",
    title: "Åpne i nettleseren",
    detail:
      "Sørg for at du besøker obno.no i en nettleser som Chrome eller Samsung Internet.",
  },
  {
    emoji: "⋮",
    title: "Trykk på menyen (tre prikker)",
    detail: "Den ligger øverst i høyre hjørne av nettleseren.",
  },
  {
    emoji: "➕",
    title: "Velg «Legg til på startskjerm» eller «Installer app»",
    detail: "Du kan også få en spørsmål om å installere – trykk da bare på «Installer».",
  },
  {
    emoji: "✅",
    title: "Trykk «Legg til» / «Installer»",
    detail:
      "Appen ligger nå på startskjermen din, akkurat som andre apps. Du kan logge inn og bruke den som vanlig.",
  },
]
