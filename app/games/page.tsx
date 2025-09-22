import type { Metadata } from 'next'
import { useState } from 'react'
import { Search, Filter, Star, Play, Trophy, Zap } from 'lucide-react'
import GameCard from '@/components/GameCard'
import GameFilter from '@/components/GameFilter'

export const metadata: Metadata = {
  title: 'Casino Games - 500+ Slots, Table Games & Live Dealers | Royal Ace Casino',
  description: 'Play 500+ premium casino games including slots, blackjack, roulette, and live dealer games. High RTPs, progressive jackpots, and instant play.',
  keywords: 'casino games, online slots, blackjack, roulette, poker, live dealer, progressive jackpots, high RTP games',
}

const gameCategories = [
  { id: 'all', name: 'All Games', count: 500 },
  { id: 'slots', name: 'Slot Games', count: 350 },
  { id: 'table', name: 'Table Games', count: 85 },
  { id: 'live', name: 'Live Dealer', count: 45 },
  { id: 'poker', name: 'Poker', count: 20 }
]

const allGames = [
  {
    id: 1,
    title: 'Royal Slots Deluxe',
    category: 'slots',
    image: '/games/royal-slots.jpg',
    rtp: '96.5%',
    jackpot: '$125,000',
    provider: 'Royal Gaming',
    featured: true
  },
  {
    id: 2,
    title: 'Blackjack Royal',
    category: 'table',
    image: '/games/blackjack.jpg',
    rtp: '99.1%',
    jackpot: 'N/A',
    provider: 'Evolution Gaming',
    featured: true
  },
  {
    id: 3,
    title: 'Diamond Roulette',
    category: 'table',
    image: '/games/roulette.jpg',
    rtp: '97.3%',
    jackpot: 'N/A',
    provider: 'NetEnt',
    featured: false
  },
  {
    id: 4,
    title: 'Ace Poker Pro',
    category: 'poker',
    image: '/games/poker.jpg',
    rtp: '98.2%',
    jackpot: '$50,000',
    provider: 'Microgaming',
    featured: true
  },
  {
    id: 5,
    title: 'Live Blackjack VIP',
    category: 'live',
    image: '/games/live-blackjack.jpg',
    rtp: '99.3%',
    jackpot: 'N/A',
    provider: 'Evolution Gaming',
    featured: false
  },
  {
    id: 6,
    title: 'Mega Fortune Dreams',
    category: 'slots',
    image: '/games/mega-fortune.jpg',
    rtp: '96.4%',
    jackpot: '$2,500,000',
    provider: 'NetEnt',
    featured: true
  },
  {
    id: 7,
    title: 'Lightning Roulette',
    category: 'live',
    image: '/games/lightning-roulette.jpg',
    rtp: '97.3%',
    jackpot: 'N/A',
    provider: 'Evolution Gaming',
    featured: false
  },
  {
    id: 8,
    title: 'Starburst XXXtreme',
    category: 'slots',
    image: '/games/starburst.jpg',
    rtp: '96.3%',
    jackpot: '$75,000',
    provider: 'NetEnt',
    featured: false
  },
  {
    id: 9,
    title: 'Baccarat Squeeze',
    category: 'live',
    image: '/games/baccarat.jpg',
    rtp: '98.9%',
    jackpot: 'N/A',
    provider: 'Evolution Gaming',
    featured: false
  },
  {
    id: 10,
    title: 'Book of Dead',
    category: 'slots',
    image: '/games/book-of-dead.jpg',
    rtp: '96.2%',
    jackpot: '$25,000',
    provider: 'Play\\'n GO',
    featured: false
  },
  {
    id: 11,
    title: 'Caribbean Stud Poker',
    category: 'poker',
    image: '/games/caribbean-stud.jpg',
    rtp: '97.8%',
    jackpot: '$100,000',
    provider: 'Microgaming',
    featured: false
  },
  {
    id: 12,
    title: 'Gonzo\\'s Quest Megaways',
    category: 'slots',
    image: '/games/gonzos-quest.jpg',
    rtp: '95.8%',
    jackpot: '$150,000',
    provider: 'Red Tiger',
    featured: true
  }
]

export default function GamesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const filteredGames = allGames.filter(game => {
    const matchesCategory = selectedCategory === 'all' || game.category === selectedCategory
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.provider.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedGames = [...filteredGames].sort((a, b) => {
    switch (sortBy) {
      case 'featured':
        return b.featured ? 1 : -1
      case 'rtp':
        return parseFloat(b.rtp) - parseFloat(a.rtp)
      case 'name':
        return a.title.localeCompare(b.title)
      case 'jackpot':
        const aJackpot = a.jackpot === 'N/A' ? 0 : parseInt(a.jackpot.replace(/[$,]/g, ''))
        const bJackpot = b.jackpot === 'N/A' ? 0 : parseInt(b.jackpot.replace(/[$,]/g, ''))
        return bJackpot - aJackpot
      default:
        return 0
    }
  })

  return (
    <div className=\