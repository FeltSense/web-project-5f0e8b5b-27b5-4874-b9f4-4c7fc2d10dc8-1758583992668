'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, Star, Shield, Clock, Smartphone, Headphones, Trophy, Zap } from 'lucide-react'
import GameCard from '@/components/GameCard'
import FeatureCard from '@/components/FeatureCard'
import TrustBar from '@/components/TrustBar'
import RegistrationForm from '@/components/RegistrationForm'

const featuredGames = [
  {
    id: 1,
    title: 'Royal Slots Deluxe',
    category: 'Slot Games',
    image: '/games/royal-slots.jpg',
    rtp: '96.5%',
    jackpot: '$125,000'
  },
  {
    id: 2,
    title: 'Blackjack Royal',
    category: 'Table Games',
    image: '/games/blackjack.jpg',
    rtp: '99.1%',
    jackpot: 'N/A'
  },
  {
    id: 3,
    title: 'Diamond Roulette',
    category: 'Table Games',
    image: '/games/roulette.jpg',
    rtp: '97.3%',
    jackpot: 'N/A'
  },
  {
    id: 4,
    title: 'Ace Poker Pro',
    category: 'Poker',
    image: '/games/poker.jpg',
    rtp: '98.2%',
    jackpot: '$50,000'
  }
]

const features = [
  {
    icon: Trophy,
    title: '$1000 Welcome Bonus',
    description: 'Get up to $1000 bonus on your first deposit plus 100 free spins on selected slots'
  },
  {
    icon: Star,
    title: '500+ Premium Games',
    description: 'Enjoy the largest collection of slots, table games, and live dealer experiences'
  },
  {
    icon: Zap,
    title: 'Instant Withdrawals',
    description: 'Fast and secure withdrawals processed within 24 hours for verified accounts'
  },
  {
    icon: Headphones,
    title: '24/7 Live Support',
    description: 'Professional customer support available around the clock via live chat and email'
  },
  {
    icon: Shield,
    title: 'SSL Encrypted Security',
    description: 'Bank-level encryption protects your personal and financial information'
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Play anywhere with our fully optimized mobile casino experience'
  }
]

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [showRegistration, setShowRegistration] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className=\