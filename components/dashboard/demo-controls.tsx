'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Play, Pause, Zap, RefreshCw } from 'lucide-react'
import type { AttackType } from '@/lib/cyber-types'

interface DemoControlsProps {
  isRunning: boolean
  onToggleSimulation: () => void
  onTriggerAttack: (type: AttackType) => void
  onReset: () => void
}

export function DemoControls({
  isRunning,
  onToggleSimulation,
  onTriggerAttack,
  onReset,
}: DemoControlsProps) {
  return (
    <Card className="glass-card rounded-xl">
      <CardContent className="flex flex-wrap items-center gap-4 p-4">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">Simulation:</span>
          <Button
            variant={isRunning ? 'default' : 'outline'}
            size="sm"
            onClick={onToggleSimulation}
            className={isRunning ? 'bg-[var(--cyber-green)] text-background hover:bg-[var(--cyber-green)]/80' : ''}
          >
            {isRunning ? (
              <>
                <Pause className="mr-1 h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-1 h-4 w-4" /> Start
              </>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">Trigger Attack:</span>
          <Select onValueChange={(value) => onTriggerAttack(value as AttackType)}>
            <SelectTrigger className="w-[160px] border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-sm">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="brute_force">Brute Force</SelectItem>
              <SelectItem value="sql_injection">SQL Injection</SelectItem>
              <SelectItem value="xss">XSS Attack</SelectItem>
              <SelectItem value="ddos">DDoS Attack</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onTriggerAttack('ddos')}
            className="border-[var(--cyber-red)] text-[var(--cyber-red)] hover:bg-[var(--cyber-red)]/20"
          >
            <Zap className="mr-1 h-4 w-4" /> Burst
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="ml-auto"
        >
          <RefreshCw className="mr-1 h-4 w-4" /> Reset
        </Button>
      </CardContent>
    </Card>
  )
}
