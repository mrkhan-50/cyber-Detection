'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface ThreatGaugeProps {
  score: number
}

export function ThreatGauge({ score }: ThreatGaugeProps) {
  const getColor = () => {
    if (score >= 75) return 'var(--cyber-red)'
    if (score >= 50) return 'var(--cyber-yellow)'
    if (score >= 25) return 'var(--cyber-cyan)'
    return 'var(--cyber-green)'
  }

  const getStatus = () => {
    if (score >= 75) return 'CRITICAL'
    if (score >= 50) return 'HIGH'
    if (score >= 25) return 'MODERATE'
    return 'LOW'
  }

  const rotation = (score / 100) * 180 - 90

  return (
    <Card className="glass-card rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-foreground">Threat Level</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="relative h-[120px] w-[200px]">
          {/* Background arc */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 120">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--cyber-green)" />
                <stop offset="33%" stopColor="var(--cyber-cyan)" />
                <stop offset="66%" stopColor="var(--cyber-yellow)" />
                <stop offset="100%" stopColor="var(--cyber-red)" />
              </linearGradient>
            </defs>
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="var(--border)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 251.2} 251.2`}
            />
          </svg>
          {/* Needle */}
          <div
            className="absolute bottom-[20px] left-1/2 h-[70px] w-[4px] origin-bottom transition-transform duration-500"
            style={{
              transform: `translateX(-50%) rotate(${rotation}deg)`,
              background: `linear-gradient(to top, ${getColor()}, transparent)`,
            }}
          >
            <div
              className="absolute -left-[4px] -top-[4px] h-[12px] w-[12px] rounded-full"
              style={{ backgroundColor: getColor(), boxShadow: `0 0 10px ${getColor()}` }}
            />
          </div>
          {/* Center circle */}
          <div
            className="absolute bottom-[16px] left-1/2 h-[16px] w-[16px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: getColor(), boxShadow: `0 0 15px ${getColor()}` }}
          />
        </div>
        <div className="mt-4 text-center">
          <p
            className="text-3xl font-bold font-mono"
            style={{ color: getColor() }}
          >
            {score.toFixed(0)}
          </p>
          <p
            className="text-sm font-semibold"
            style={{ color: getColor() }}
          >
            {getStatus()}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
