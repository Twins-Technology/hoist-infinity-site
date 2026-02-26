import type { Metadata, Viewport } from "next"
import { Cairo, Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })
const cairo = Cairo({ subsets: ["arabic"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://hoist-t.com"),
  title: {
    default: "Hoist Infinity | Crane Rental & Heavy Lifting in Saudi Arabia",
    template: "%s | Hoist Infinity",
  },
  description:
    "Hoist Infinity - Professional crane rental, heavy lifting, rigging, and transport services in Riyadh, Jeddah, and Dammam, Saudi Arabia.",
  openGraph: {
    type: "website",
    siteName: "Hoist Infinity",
    locale: "ar_SA",
    alternateLocale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#B5B835",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html style={{ fontFamily: `${cairo.style.fontFamily}, ${geistSans.style.fontFamily}` }}>
      <body style={{ fontFamily: `${cairo.style.fontFamily}, ${geistSans.style.fontFamily}` }}>
        {children}
      </body>
    </html>
  )
}
