import type { Metadata, Viewport } from "next"
import "./globals.css"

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
  return children
}
