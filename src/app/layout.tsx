import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

import { ThemeProvider } from "@/components/providers/theme-provider"
import { AppProvider } from "@/contexts/app-context"
import { UserProvider } from "@/contexts/user-context"
import { LayoutProvider } from "@/contexts/layout-context"
import { I18nProvider } from "@/components/providers/i18n-provider"
import { DirectionProvider } from "@/components/ui/direction"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    <html lang="ar" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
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
