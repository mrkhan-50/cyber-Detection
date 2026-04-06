'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, X, Shield, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AttackAlert } from '@/lib/cyber-types'
import { ATTACK_LABELS, SEVERITY_COLORS } from '@/lib/cyber-types'

interface AttackWarningProps {
  latestAlert: AttackAlert | null
  onDismiss: () => void
}

export function AttackWarning({ latestAlert, onDismiss }: AttackWarningProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null)

  // Play warning sound
  const playWarningSound = (severity: AttackAlert['severity']) => {
    if (!soundEnabled) return

    try {
      const ctx = audioContext || new AudioContext()
      if (!audioContext) setAudioContext(ctx)

      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      // Different frequencies for different severities
      const frequencies: Record<AttackAlert['severity'], number> = {
        low: 400,
        medium: 600,
        high: 800,
        critical: 1000,
      }

      oscillator.frequency.value = frequencies[severity]
      oscillator.type = 'square'

      gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.5)

      // For critical alerts, play two beeps
      if (severity === 'critical' || severity === 'high') {
        const oscillator2 = ctx.createOscillator()
        const gainNode2 = ctx.createGain()
        oscillator2.connect(gainNode2)
        gainNode2.connect(ctx.destination)
        oscillator2.frequency.value = frequencies[severity] * 1.2
        oscillator2.type = 'square'
        gainNode2.gain.setValueAtTime(0.1, ctx.currentTime + 0.2)
        gainNode2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7)
        oscillator2.start(ctx.currentTime + 0.2)
        oscillator2.stop(ctx.currentTime + 0.7)
      }
    } catch {
      // Audio not supported or blocked
    }
  }

  useEffect(() => {
    if (latestAlert && (latestAlert.severity === 'high' || latestAlert.severity === 'critical')) {
      setIsVisible(true)
      playWarningSound(latestAlert.severity)

      // Auto-dismiss after 8 seconds for non-critical
      if (latestAlert.severity !== 'critical') {
        const timer = setTimeout(() => {
          setIsVisible(false)
          onDismiss()
        }, 8000)
        return () => clearTimeout(timer)
      }
    }
  }, [latestAlert, onDismiss])

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss()
  }

  if (!isVisible || !latestAlert) return null

  const isCritical = latestAlert.severity === 'critical'
  const severityColor = SEVERITY_COLORS[latestAlert.severity]

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-4 pointer-events-none">
      {/* Backdrop overlay for critical alerts */}
      {isCritical && (
        <div className="absolute inset-0 bg-[var(--cyber-red)]/10 animate-pulse pointer-events-none" />
      )}

      {/* Warning Banner */}
      <div
        className={`pointer-events-auto mx-4 w-full max-w-2xl overflow-hidden rounded-xl border-2 shadow-2xl transition-all duration-300 ${
          isCritical
            ? 'border-[var(--cyber-red)] animate-pulse'
            : 'border-[var(--cyber-yellow)]'
        }`}
        style={{
          background: 'oklch(0.12 0.02 260 / 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: `0 0 40px ${isCritical ? 'oklch(0.55 0.22 25 / 0.5)' : 'oklch(0.8 0.15 80 / 0.4)'}`,
        }}
      >
        {/* Animated top border */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${severityColor}, transparent)`,
            animation: 'pulse 1s ease-in-out infinite',
          }}
        />

        <div className="p-4">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                isCritical ? 'animate-bounce' : 'animate-pulse'
              }`}
              style={{
                background: `${severityColor}20`,
                boxShadow: `0 0 20px ${severityColor}`,
              }}
            >
              <AlertTriangle
                className="h-6 w-6"
                style={{ color: severityColor }}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    background: `${severityColor}30`,
                    color: severityColor,
                  }}
                >
                  {latestAlert.severity} Threat
                </span>
                <span className="text-xs text-muted-foreground">
                  {latestAlert.timestamp.toLocaleTimeString()}
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-1">
                {ATTACK_LABELS[latestAlert.attackType]} Detected
              </h3>

              <p className="text-sm text-muted-foreground mb-2">
                {latestAlert.description}
              </p>

              <div className="flex items-center gap-4 text-xs">
                <span className="text-muted-foreground">
                  Source: <span className="font-mono text-foreground">{latestAlert.sourceIP}</span>
                </span>
                <span
                  className={`flex items-center gap-1 ${
                    latestAlert.blocked ? 'text-[var(--cyber-green)]' : 'text-[var(--cyber-red)]'
                  }`}
                >
                  <Shield className="h-3 w-3" />
                  {latestAlert.blocked ? 'Blocked' : 'Active Threat'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDismiss}
                className="h-8 w-8 hover:bg-[var(--glass-bg)]"
              >
                <X className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="h-8 w-8 hover:bg-[var(--glass-bg)]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[var(--cyber-cyan)]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Progress bar for auto-dismiss */}
        {!isCritical && (
          <div className="h-1 bg-secondary/30">
            <div
              className="h-full transition-all"
              style={{
                background: severityColor,
                animation: 'shrink-width 8s linear forwards',
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
