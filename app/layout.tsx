import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { RegisterServiceWorker } from "@/components/pwa/register-service-worker"
import { MobileNavMenu } from "@/components/mobile-nav-menu"
import Link from "next/link"
import Image from "next/image"

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Optimal Biehelse Norge (OBNO)",
    template: "%s · OBNO",
  },
  description:
    "Optimal Biehelse Norge jobber for bedre biehelse og flere pollinatorer gjennom kunnskap, tiltak og samarbeid.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
}

export const viewport: Viewport = {
  themeColor: "#174B2C",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const year = new Date().getFullYear()
  return (
    <html
      lang="nb"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RegisterServiceWorker />
        <div className="flex min-h-full flex-1 flex-col">
          <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <Image
                  src="/logo.png"
                  alt="Optimal Biehelse Norge (OBNO)"
                  width={128}
                  height={128}
                  className="h-10 w-auto"
                  priority
                />
              </Link>
              <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
                <Link href="/om-oss" className="hover:text-foreground">
                  Om oss
                </Link>
                <Link href="/biehelse" className="hover:text-foreground">
                  Biehelse
                </Link>
                <Link href="/bli-medlem" className="hover:text-foreground">
                  Bli medlem
                </Link>
                <Link href="/lodd" className="hover:text-foreground">
                  Lotteri
                </Link>
              </nav>
              <div className="flex items-center gap-2">
                <MobileNavMenu />
                <Link
                  href="/min-side"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
                >
                  Min side
                </Link>
                <Link
                  href="/bli-medlem"
                  className="hidden items-center justify-center rounded-lg border bg-background px-3 py-1.5 text-sm font-medium shadow-sm hover:bg-muted md:inline-flex"
                >
                  Bli medlem
                </Link>
              </div>
            </div>
          </header>

          <div className="flex flex-1 flex-col">{children}</div>

          <footer className="border-t bg-card">
            <div className="mx-auto max-w-7xl px-4 py-12">
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-3">
                  <Link href="/" className="flex items-center gap-2">
                    <Image src="/logo.png" alt="OBNO" width={40} height={40} className="h-9 w-9" />
                    <span className="font-bold">Optimal Biehelse Norge</span>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    En frivillig organisasjon som jobber for robuste bifolk, tryggere
                    økosystemer og mer kunnskap om bier, humler og pollinatorer.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">Navigasjon</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li><Link href="/biehelse" className="hover:text-foreground">Biehelse</Link></li>
                    <li><Link href="/mat-og-miljo" className="hover:text-foreground">Prosjekter</Link></li>
                    <li><Link href="/om-oss" className="hover:text-foreground">Om oss</Link></li>
                    <li><Link href="/lodd" className="hover:text-foreground">Lotteri</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">Medlemskap</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li><Link href="/bli-medlem" className="hover:text-foreground">Bli medlem</Link></li>
                    <li><Link href="/min-side" className="hover:text-foreground">Min side</Link></li>
                    <li><Link href="/butikker-med-bie-eske" className="hover:text-foreground">Butikker med bie-eske</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">Kontakt</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>
                      E-post:{" "}
                      <a href="mailto:post@obno.no" className="underline underline-offset-4 hover:text-foreground">
                        post@obno.no
                      </a>
                    </li>
                    <li>Org.nr: <span className="font-medium text-foreground">937 528 191</span></li>
                    <li>Konto: <span className="font-medium text-foreground">3626 75 74418</span></li>
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
                <div>© {year} Optimal Biehelse Norge (OBNO)</div>
                <div className="flex items-center gap-4">
                  <Link href="/om-oss" className="hover:text-foreground">Personvern</Link>
                  <a href="https://w2.brreg.no/enhet/sok/detalj.jsp?orgnr=937528191" target="_blank" rel="noreferrer" className="hover:text-foreground">Brønnøysund</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
