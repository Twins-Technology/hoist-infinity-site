import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://hoist-t.com"),
  title: {
    default: "Hoist Infinity | Elevators, Escalators & Building Systems in Saudi Arabia",
    template: "%s | Hoist Infinity",
  },
  description:
    "Hoist Infinity - Professional elevator, escalator, low-current, and security system solutions in Riyadh, Jeddah, Dammam, and Qassim, Saudi Arabia.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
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
    <html>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700;800&family=Cairo:wght@400;500;600;700;800&family=Sora:wght@700;800&display=swap"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
