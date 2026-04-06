'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { TrafficEvent } from '@/lib/cyber-types'
import { ATTACK_LABELS } from '@/lib/cyber-types'

interface TrafficTableProps {
  events: TrafficEvent[]
}

export function TrafficTable({ events }: TrafficTableProps) {
  const getThreatColor = (score: number) => {
    if (score >= 75) return 'text-[var(--cyber-red)]'
    if (score >= 50) return 'text-[var(--cyber-yellow)]'
    if (score >= 25) return 'text-[var(--cyber-cyan)]'
    return 'text-[var(--cyber-green)]'
  }

  const getAttackBadgeColor = (type: string) => {
    if (type === 'normal') return 'bg-[var(--cyber-green)]/20 text-[var(--cyber-green)] border-[var(--cyber-green)]/50'
    return 'bg-[var(--cyber-red)]/20 text-[var(--cyber-red)] border-[var(--cyber-red)]/50'
  }

  return (
    <Card className="glass-card rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-foreground">Network Traffic Log</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="text-muted-foreground">Time</TableHead>
                <TableHead className="text-muted-foreground">Source IP</TableHead>
                <TableHead className="text-muted-foreground">Protocol</TableHead>
                <TableHead className="text-muted-foreground">Port</TableHead>
                <TableHead className="text-muted-foreground">Type</TableHead>
                <TableHead className="text-muted-foreground">Score</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.slice(0, 50).map((event) => (
                <TableRow key={event.id} className="border-border/30 hover:bg-secondary/30">
                  <TableCell className="text-muted-foreground text-xs font-mono">
                    {event.timestamp.toLocaleTimeString()}
                  </TableCell>
                  <TableCell className="text-foreground text-xs font-mono">
                    {event.sourceIP}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-border text-foreground text-xs">
                      {event.protocol}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs font-mono">
                    {event.port}
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getAttackBadgeColor(event.attackType)} text-xs`}>
                      {ATTACK_LABELS[event.attackType]}
                    </Badge>
                  </TableCell>
                  <TableCell className={`font-mono font-bold ${getThreatColor(event.threatScore)}`}>
                    {event.threatScore}
                  </TableCell>
                  <TableCell>
                    {event.blocked ? (
                      <Badge variant="outline" className="border-[var(--cyber-red)] text-[var(--cyber-red)] text-xs">
                        BLOCKED
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-[var(--cyber-green)] text-[var(--cyber-green)] text-xs">
                        ALLOWED
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
