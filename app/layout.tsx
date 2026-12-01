import type { Metadata } from "next"
import { Noto_Sans_HK, Rubik } from "next/font/google"
import { ConvexClientProvider } from "@/components/convex-provider"
import "./globals.css"

const sans = Noto_Sans_HK({ subsets: ["latin"], weight: ["400", "500", "700"] })
const rubik = Rubik({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-rubik" })

export const metadata: Metadata = { title: "LocoSpot", description: "現場即泊" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-HK">
      <body className={`${sans.className} ${rubik.variable}`}>
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  )
}
