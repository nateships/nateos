import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { DesktopShell } from '@/components/os/DesktopShell'
import { BASE_OG, BASE_TWITTER, HOME_TITLE, SITE_NAME, SITE_URL } from '@/lib/seo'

const DESCRIPTION =
  "Nate O'Farrell builds TimescaleDB Enterprise at Tiger Data. Explore Rolle, IDEA HPC, SleepBar, hemodiff, and his AWS re:Invent talk in a macOS-style portfolio."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s · NateOS',
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  authors: [{ name: "Nate O'Farrell", url: SITE_URL }],
  creator: "Nate O'Farrell",
  publisher: "Nate O'Farrell",
  keywords: [
    "Nate O'Farrell",
    'platform engineering',
    'infrastructure engineering',
    'HPC',
    'AWS',
    'Kubernetes',
    'Terraform',
    'Tiger Data',
    'TimescaleDB',
    'PostgreSQL',
    'IDEA HPC',
    'Commonwealth Fusion Systems',
    'CFS',
    'fusion',
    'portfolio',
    'macOS',
    'Next.js',
  ],
  alternates: { canonical: '/' },
  openGraph: { ...BASE_OG, title: HOME_TITLE, description: DESCRIPTION },
  twitter: { ...BASE_TWITTER, title: HOME_TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

// Structured data — only static constants below, no user input. Safe for
// dangerouslySetInnerHTML; this is the standard Next.js JSON-LD pattern.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: "Nate O'Farrell",
  url: SITE_URL,
  email: 'mailto:nate@nateofarrell.com',
  jobTitle: 'Staff Engineer',
  worksFor: { '@type': 'Organization', name: 'Tiger Data' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tewksbury',
    addressRegion: 'MA',
    addressCountry: 'US',
  },
  sameAs: ['https://github.com/nateships', 'https://www.linkedin.com/in/nateofarrell/'],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  author: { '@type': 'Person', name: "Nate O'Farrell" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white overflow-hidden">
        <DesktopShell>{children}</DesktopShell>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  )
}
