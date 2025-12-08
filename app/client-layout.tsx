"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"

import "./globals.css"

import { ThemeProvider } from "@/components/theme-provider"
import { LoadingScreen } from "@/components/loading-screen"
import { AppLoadProvider } from "./AppLoadContext"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-inter",
})

export default function ClientRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [hasAppLoaded, setHasAppLoaded] = useState(false)

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {!hasAppLoaded && <LoadingScreen onComplete={() => setHasAppLoaded(true)} />}
          <div className={hasAppLoaded ? "" : "hidden"}>
            <AppLoadProvider hasAppLoaded={hasAppLoaded}>
              {children}
            </AppLoadProvider>
          </div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
