import type { Metadata, Viewport } from 'next'

import { LandingPage } from '@/components/pages/landing/LandingPage'

const title = 'Maxx - software engineer'
const description =
  'Software engineer at Magnolia CMS. Recent work: System Design Roadmap, KidHub and BigGuard.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.maxxx.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
}

export const viewport: Viewport = { themeColor: '#F2F5F7' }

export default function Page() {
  return <LandingPage />
}
