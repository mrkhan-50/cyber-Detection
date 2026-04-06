'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ShieldAlert, ShieldCheck } from 'lucide-react'
import type { AttackAlert } from '@/lib/cyber-types'
import { ATTACK_LABELS } from '@/lib/cyber-types'

interface AttackFeedProps {
  alerts: AttackAlert[]
}

const severityColors: Record<AttackAlert['severity'], string> = {
  low: 'bg-[var(--cyber-green)]/20 text-[var(--cyber-green)] border-[var(--cyber-green)]/50',
  medium: 'bg-[var(--cyber-yellow)]/20 text-[var(--cyber-yellow)] border-[var(--cyber-yellow)]/50',
  high: 'bg-[var(--cyber-red)]/20 text-[var(--cyber-red)] border-[var(--cyber-red)]/50',
  critical: 'bg-destructive/20 text-destructive border-destructive/50',
}

export function AttackFeed({ alerts }: AttackFeedProps) {
  return (
    <Card className="glass-card rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-foreground">
          <ShieldAlert className="h-5 w-5 text-[var(--cyber-red)]" />
          Live Attack Feed
          <Badge variant="outline" className="ml-auto border-[var(--cyber-cyan)] text-[var(--cyber-cyan)]">
            {alerts.length} alerts
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          {alerts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <ShieldCheck className="mb-2 h-12 w-12 text-[var(--cyber-green)]" />
              <p>No active threats detected</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] p-3 transition-all hover:bg-[var(--secondary)] backdrop-blur-sm"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <Badge className={severityColors[alert.severity]}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <span className="text-muted-foreground text-xs font-mono">
                      {alert.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="mb-1 text-sm font-medium text-foreground">
                    {ATTACK_LABELS[alert.attackType]}
                  </p>
                  <p className="text-muted-foreground text-xs">{alert.description}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-muted-foreground text-xs font-mono">
                      {alert.sourceIP}
                    </span>
                    {alert.blocked ? (
                      <Badge variant="outline" className="border-[var(--cyber-green)] text-[var(--cyber-green)] text-xs">
                        BLOCKED
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-[var(--cyber-yellow)] text-[var(--cyber-yellow)] text-xs">
                        MONITORING
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
