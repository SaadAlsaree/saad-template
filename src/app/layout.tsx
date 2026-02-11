import type { Metadata } from "next"
import { Geist, Geist_Mono, Cairo, Cairo_Play, Amiri, Noto_Naskh_Arabic, Tajawal } from "next/font/google"
import "./globals.css"
import "./theme.css"

import { ThemeProvider } from "@/components/providers/theme-provider"
import { AppProvider } from "@/contexts/app-context"
import { UserProvider } from "@/contexts/user-context"
import { LayoutProvider } from "@/contexts/layout-context"
import { I18nProvider } from "@/components/providers/i18n-provider"
import { DirectionProvider } from "@/components/ui/direction"
import { Toaster } from "@/components/ui/sonner"
import { AppLoadingBar } from "@/components/app-loading-bar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
})

const cairoPlay = Cairo_Play({
  variable: "--font-cairo-play",
  subsets: ["arabic"],
})

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
})

const notoNaskh = Noto_Naskh_Arabic({
  variable: "--font-noto-naskh",
  subsets: ["arabic"],
  weight: ["400", "700"],
})

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "Admin Template",
  description: "Modern admin template built with Next.js and shadcn/ui",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} ${cairoPlay.variable} ${amiri.variable} ${notoNaskh.variable} ${tajawal.variable} antialiased`}>
      <body>
        <AppLoadingBar />
        <I18nProvider>
          <DirectionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <LayoutProvider>
              <AppProvider>
                <UserProvider>
                  {children}
                  <Toaster />
                </UserProvider>
              </AppProvider>
            </LayoutProvider>
          </ThemeProvider>
        </DirectionProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
