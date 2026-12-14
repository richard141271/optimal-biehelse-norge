"use client"

import { useEffect } from "react"

export function RegisterServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return

    ;(async () => {
      try {
        const reg = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        })

        // Søk etter oppdateringer når siden fokuseres
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing
          if (!nw) return
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              // Ny versjon tilgjengelig – kan eventuelt vise "oppdater"-prompt
              try {
                nw.postMessage({ type: "SKIP_WAITING" })
              } catch {}
            }
          })
        })

        // Kontroller at vi bruker nyeste SW
        if (reg.waiting && navigator.serviceWorker.controller) {
          try {
            reg.waiting.postMessage({ type: "SKIP_WAITING" })
          } catch {}
        }
      } catch {
        // Service worker ikke tilgjengelig (f.eks. ikke HTTPS) – det er ok
      }
    })()
  }, [])

  return null
}
