import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export const dynamic = "force-dynamic"

/**
 * Keep-alive mot Supabase.
 *
 * Supabase sitt gratisprosjekt pauses automatisk etter ~7 dager uten
 * databaseaktivitet. Denne ruta gjør ett lett SELECT for å holde
 * instansen varm. Kalles av Vercel Cron to ganger i døgnet (06:00 og 18:00).
 *
 * På Vercel Hobby er grensen 1 kjøring/dag per cron-jobb, så vi bruker
 * to identiske jobber på ulike tider for å få 2 treff i døgnet.
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET

  if (cronSecret && request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { ok: false, error: "Supabase er ikke konfigurert." },
      { status: 500 }
    )
  }

  try {
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false },
    })

    // Lett spørring mot en tabell som finnes. `head: true` returnerer
    // ingen rader, bare metadata – svært billig.
    const { error } = await admin
      .from("medlemmer")
      .select("id", { head: true })
      .limit(1)

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      ok: true,
      checkedAt: new Date().toISOString(),
    })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Kunne ikke kontakte Supabase" },
      { status: 500 }
    )
  }
}
