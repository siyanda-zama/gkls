import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from "next/script"
import { Toaster } from "sonner"
import "./globals.css"

const antartica = localFont({
  src: "../public/fonts/AntartidaRounded-Black.ttf",
  variable: "--font-antartica",
  display: "swap",
})

export const metadata: Metadata = {
  title: "GKLS - Global Kingdom Leadership Summit",
  description: "Leadership, Mentoring & Succession - The premier Kingdom leadership conference powered by FCA",
  generator: "v0.app",
  manifest: "/manifest.json",
  icons: {
    icon: "/gkls-logo.png",
    apple: "/gkls-logo.png",
    shortcut: "/gkls-logo.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "GKLS",
  },
  applicationName: "GKLS - Global Kingdom Leadership Summit",
  keywords: [
    "GKLS",
    "Global Kingdom Leadership Summit",
    "Leadership",
    "Mentoring",
    "Succession",
    "Conference",
    "Kingdom",
    "FCA",
    "Events",
  ],
  authors: [{ name: "FCA" }],
  creator: "FCA",
  publisher: "FCA",
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://gkls.co.za",
    title: "GKLS - Global Kingdom Leadership Summit",
    description: "Experience leadership, mentoring & succession at the premier Kingdom leadership conference",
    siteName: "GKLS",
    images: [
      {
        url: "/gkls-logo.png",
        width: 1200,
        height: 630,
        alt: "GKLS - Global Kingdom Leadership Summit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GKLS - Global Kingdom Leadership Summit",
    description: "Experience leadership, mentoring & succession at the premier Kingdom leadership conference",
    images: ["/gkls-logo.png"],
    creator: "@gkls_summit",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#1400FF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-antartica antialiased">
        <Suspense fallback={null}>{children}</Suspense>
        <Toaster position="top-center" richColors />
        <Analytics />

        {/* Service Worker Registration */}
        <Script id="register-sw" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(
                  function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                  },
                  function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  }
                );
              });
            }
          `}
        </Script>
      </body>
    </html>
  )
}
