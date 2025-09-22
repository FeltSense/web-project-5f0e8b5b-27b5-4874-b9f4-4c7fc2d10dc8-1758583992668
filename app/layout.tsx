import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BonusBanner from '@/components/BonusBanner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Royal Ace Casino - Premium Online Casino with $1000 Welcome Bonus',
  description: 'Experience the ultimate online casino at Royal Ace Casino. Enjoy 500+ premium games, instant withdrawals, 24/7 support, and claim your $1000 welcome bonus today!',
  keywords: 'online casino, casino games, slots, blackjack, roulette, poker, welcome bonus, Royal Ace Casino, premium gaming',
  authors: [{ name: 'Royal Ace Casino' }],
  creator: 'Royal Ace Casino',
  publisher: 'Royal Ace Casino',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://royalacecasino.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Royal Ace Casino - Premium Online Casino Experience',
    description: 'Join Royal Ace Casino for the ultimate online gaming experience. 500+ games, $1000 welcome bonus, instant withdrawals, and 24/7 support.',
    url: 'https://royalacecasino.com',
    siteName: 'Royal Ace Casino',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Royal Ace Casino - Premium Online Gaming',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal Ace Casino - Premium Online Casino',
    description: 'Experience premium online gaming with $1000 welcome bonus and 500+ games.',
    images: ['/twitter-image.jpg'],
    creator: '@royalacecasino',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang=\