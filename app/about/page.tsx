import type { Metadata } from 'next'
import Image from 'next/image'
import { Shield, Award, Users, Clock, Globe, Lock, CheckCircle, Star } from 'lucide-react'
import TrustBar from '@/components/TrustBar'

export const metadata: Metadata = {
  title: 'About Royal Ace Casino - Licensed & Secure Online Gaming',
  description: 'Learn about Royal Ace Casino\\'s commitment to fair gaming, security, and responsible gambling. Licensed and regulated for your protection.',
  keywords: 'about Royal Ace Casino, online casino license, secure gaming, responsible gambling, casino security',
}

const licenses = [
  {
    name: 'Curacao Gaming License',
    number: 'GLH-OCCHKTW0703052021',
    authority: 'Government of Curacao',
    status: 'Active'
  },
  {
    name: 'eCOGRA Certified',
    number: 'TST-2023-RAC-001',
    authority: 'eCOGRA Testing',
    status: 'Verified'
  }
]

const securityFeatures = [
  {
    icon: Lock,
    title: '256-bit SSL Encryption',
    description: 'All data transmissions are protected with bank-level encryption technology'
  },
  {
    icon: Shield,
    title: 'Firewall Protection',
    description: 'Advanced firewall systems protect against unauthorized access and cyber threats'
  },
  {
    icon: CheckCircle,
    title: 'Regular Security Audits',
    description: 'Independent third-party security audits ensure the highest protection standards'
  },
  {
    icon: Users,
    title: 'Identity Verification',
    description: 'Comprehensive KYC procedures to prevent fraud and ensure player safety'
  }
]

const responsibleGaming = [
  {
    title: 'Deposit Limits',
    description: 'Set daily, weekly, or monthly deposit limits to control your spending'
  },
  {
    title: 'Session Time Limits',
    description: 'Manage your gaming time with customizable session duration controls'
  },
  {
    title: 'Self-Exclusion',
    description: 'Temporarily or permanently exclude yourself from gaming activities'
  },
  {
    title: 'Reality Checks',
    description: 'Regular pop-up reminders about your gaming session duration'
  },
  {
    title: 'Loss Limits',
    description: 'Set maximum loss limits to prevent excessive gambling'
  },
  {
    title: 'Professional Support',
    description: 'Access to gambling addiction counselors and support organizations'
  }
]

export default function AboutPage() {
  return (
    <div className=\