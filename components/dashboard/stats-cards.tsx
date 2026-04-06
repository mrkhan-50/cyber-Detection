'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Shield, ShieldAlert, Activity, Zap } from 'lucide-react'
import type { TrafficStats } from '@/lib/cyber-types'

interface StatsCardsProps {
  stats: TrafficStats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const cards = [
    {
      title: 'Total Requests',
      value: formatNumber(stats.totalRequests),
      icon: Activity,
      color: 'text-[var(--cyber-cyan)]',
      bgGlow: 'shadow-[0_0_15px_var(--cyber-cyan)]',
    },
    {
      title: 'Attacks Detected',
      value: formatNumber(stats.attacksDetected),
      icon: ShieldAlert,
      color: 'text-[var(--cyber-red)]',
      bgGlow: 'shadow-[0_0_15px_var(--cyber-red)]',
    },
    {
      title: 'Blocked Requests',
      value: formatNumber(stats.blockedRequests),
      icon: Shield,
      color: 'text-[var(--cyber-green)]',
      bgGlow: 'shadow-[0_0_15px_var(--cyber-green)]',
    },
    {
      title: 'Threat Score',
      value: stats.averageThreatScore.toFixed(0),
      icon: Zap,
      color: stats.averageThreatScore > 50 ? 'text-[var(--cyber-red)]' : 'text-[var(--cyber-yellow)]',
      bgGlow: stats.averageThreatScore > 50 ? 'shadow-[0_0_15px_var(--cyber-red)]' : 'shadow-[0_0_15px_var(--cyber-yellow)]',
    },
    {
      title: 'Data Processed',
      value: formatNumber(stats.bytesProcessed) + 'B',
      icon: Activity,
      color: 'text-[var(--cyber-purple)]',
      bgGlow: 'shadow-[0_0_15px_var(--cyber-purple)]',
    },
    {
      title: 'Active Connections',
      value: formatNumber(stats.activeConnections),
      icon: Zap,
      color: 'text-[var(--cyber-cyan)]',
      bgGlow: 'shadow-[0_0_15px_var(--cyber-cyan)]',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {cards.map((card) => (
        <Card
          key={card.title}
          className={`glass-card rounded-xl transition-all duration-300 hover:scale-105 hover:border-[var(--cyber-cyan)]/30 ${card.bgGlow}`}
        >
          <CardContent className="flex flex-col items-center justify-center p-4 text-center">
            <card.icon className={`mb-2 h-6 w-6 ${card.color}`} />
            <p className="text-muted-foreground text-xs">{card.title}</p>
            <p className={`text-2xl font-bold font-mono ${card.color}`}>{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
