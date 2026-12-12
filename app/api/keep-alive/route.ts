import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export const dynamic = "force-dynamic"
// Hindre caching av svar, slik at cron alltid får en fersk ping.
export const revalidate = 0

/**
 * Keep-alive mot Supabase.
 *
 * Gjør en lett spørring mot databasen for å holde tilkoblingen varm
 * (spesielt nyttig for å unngå at Supabase-instansen går i dvale på
 * gratisplanen). Kan kalles av en cron-jobb (f.eks. Vercel Cron)
 * hvert 5.–10. minutt.
 *
 * Eksportert kun for testing.
 */
export async function GET(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  // Vercel Cron sender automatisk `Authorization: Bearer <CRON_SECRET>`
  // hvis miljøvariabelen CRON_SECRET er satt. Vi godtar også det egne
  // KEEP_ALIVE_TOKEN for manuell testing.
  const cronSecret = process.env.CRON_SECRET
  const keepAliveToken = process.env.KEEP_ALIVE_TOKEN
  const authHeader = request.headers.get("authorization") ?? ""
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null

  if (cronSecret || keepAliveToken) {
    const url = new URL(request.url)
    const token = url.searchParams.get("token") || request.headers.get("x-keep-alive-token")
    const valid =
      (cronSecret && bearer === cronSecret) ||
      (keepAliveToken && token === keepAliveToken)
    if (!valid) {
      return NextResponse.json({ ok: false, feil: "Uautorisert." }, { status: 401 })
    }
  }

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { ok: false, feil: "Supabase er ikke konfigurert." },
      { status: 500 }
    )
  }

  const start = Date.now()

  try {
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false },
    })

    // Lett spørring som holder tilkoblingen varm. `head: true` returnerer
    // ingen rader, bare metadata – svært billig.
    const { error } = await admin
      .from("medlemmer")
      .select("id", { head: true, count: "exact" })
      .limit(1)

    if (error) {
      // En PostgREST/relasjonsfeil betyr fortsatt at tilkoblingen lever.
      // Vi logger den, men svarer OK så lenge det ikke er en nettverksfeil.
      const isConnectionError =
        /fetch|ECONN|ETIMEDOUT|socket|hang up|network/i.test(String(error.message ?? ""))
      if (isConnectionError) {
        return NextResponse.json(
          { ok: false, feil: "Tilkoblingsfeil mot Supabase.", detalj: error.message },
          { status: 503 }
        )
      }
    }

    const elapsed = Date.now() - start
    return NextResponse.json({
      ok: true,
      melding: "Supabase er tilkoblet.",
      tid_ms: elapsed,
      tidspunkt: new Date().toISOString(),
    })
  } catch (err) {
    const elapsed = Date.now() - start
    return NextResponse.json(
      {
        ok: false,
        feil: "Ukjent feil mot Supabase.",
        detalj: err instanceof Error ? err.message : String(err),
        tid_ms: elapsed,
      },
      { status: 503 }
    )
  }
}
