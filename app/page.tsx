'use client'

import { useState, useEffect, useCallback } from 'react'
import { Shield } from 'lucide-react'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { TrafficChart } from '@/components/dashboard/traffic-chart'
import { AttackFeed } from '@/components/dashboard/attack-feed'
import { AttackDistribution } from '@/components/dashboard/attack-distribution'
import { ThreatGauge } from '@/components/dashboard/threat-gauge'
import { TrafficTable } from '@/components/dashboard/traffic-table'
import { DemoControls } from '@/components/dashboard/demo-controls'
import { AttackWarning } from '@/components/dashboard/attack-warning'
import {
  generateTrafficEvent,
  generateAlert,
  generateInitialChartData,
  updateChartData,
  generateAttackDistribution,
} from '@/lib/traffic-simulator'
import type { TrafficEvent, AttackAlert, TrafficStats, ChartDataPoint, AttackType } from '@/lib/cyber-types'

export default function CyberDashboard() {
  const [isRunning, setIsRunning] = useState(true)
  const [events, setEvents] = useState<TrafficEvent[]>([])
  const [alerts, setAlerts] = useState<AttackAlert[]>([])
  const [currentWarning, setCurrentWarning] = useState<AttackAlert | null>(null)
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const [stats, setStats] = useState<TrafficStats>({
    totalRequests: 0,
    blockedRequests: 0,
    attacksDetected: 0,
    averageThreatScore: 0,
    bytesProcessed: 0,
    activeConnections: 0,
  })

  // Initialize chart data
  useEffect(() => {
    setChartData(generateInitialChartData())
  }, [])

  // Calculate stats from events
  const updateStats = useCallback((newEvents: TrafficEvent[]) => {
    const totalRequests = newEvents.length
    const blockedRequests = newEvents.filter((e) => e.blocked).length
    const attacksDetected = newEvents.filter((e) => e.attackType !== 'normal').length
    const averageThreatScore =
      totalRequests > 0
        ? newEvents.reduce((sum, e) => sum + e.threatScore, 0) / totalRequests
        : 0
    const bytesProcessed = newEvents.reduce((sum, e) => sum + e.bytesIn + e.bytesOut, 0)
    const activeConnections = Math.min(totalRequests, Math.floor(Math.random() * 50) + 10)

    setStats({
      totalRequests,
      blockedRequests,
      attacksDetected,
      averageThreatScore,
      bytesProcessed,
      activeConnections,
    })
  }, [])

  // Simulation loop - generates only normal traffic
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      // Generate 1-3 normal traffic events per tick
      const numEvents = Math.floor(Math.random() * 3) + 1
      const newEvents: TrafficEvent[] = []

      for (let i = 0; i < numEvents; i++) {
        // Generate normal traffic only - no attacks in automatic simulation
        const event = generateTrafficEvent('normal')
        newEvents.push(event)
      }

      setEvents((prev) => {
        const updated = [...newEvents, ...prev].slice(0, 500)
        updateStats(updated)
        return updated
      })

      // Update chart data
      const normalCount = newEvents.length * 20 + Math.floor(Math.random() * 30)
      const suspiciousCount = Math.floor(Math.random() * 15)
      const attackCount = 0 // No attacks in automatic simulation

      setChartData((prev) => updateChartData(prev, normalCount, suspiciousCount, attackCount))
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, updateStats])

  const handleToggleSimulation = () => {
    setIsRunning((prev) => !prev)
  }

  const handleTriggerAttack = (type: AttackType) => {
    // Generate a burst of attack events with warning
    const burstSize = type === 'ddos' ? 10 : 5
    const newEvents: TrafficEvent[] = []
    let firstAlert: AttackAlert | null = null

    for (let i = 0; i < burstSize; i++) {
      const event = generateTrafficEvent(type)
      newEvents.push(event)

      // Store the first alert to display in warning
      const alert = generateAlert(event)
      if (alert && !firstAlert) {
        firstAlert = alert
        // Add all alerts to feed
        setAlerts((prev) => [alert, ...prev].slice(0, 50))
      } else if (alert) {
        setAlerts((prev) => [alert, ...prev].slice(0, 50))
      }
    }

    // Only show warning for manually triggered attacks
    if (firstAlert) {
      setCurrentWarning(firstAlert)
    }

    setEvents((prev) => {
      const updated = [...newEvents, ...prev].slice(0, 500)
      updateStats(updated)
      return updated
    })
  }

  const handleDismissWarning = () => {
    setCurrentWarning(null)
  }

  const handleReset = () => {
    setEvents([])
    setAlerts([])
    setCurrentWarning(null)
    setChartData(generateInitialChartData())
    setStats({
      totalRequests: 0,
      blockedRequests: 0,
      attacksDetected: 0,
      averageThreatScore: 0,
      bytesProcessed: 0,
      activeConnections: 0,
    })
  }

  return (
    <div className="cyber-mesh-bg min-h-screen p-4 md:p-6 lg:p-8">
      {/* Attack Warning Popup */}
      <AttackWarning
        latestAlert={currentWarning}
        onDismiss={handleDismissWarning}
      />

      {/* Header */}
      <header className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <div className="glass-card flex h-12 w-12 items-center justify-center rounded-xl glow-pulse">
            <Shield className="h-7 w-7 text-[var(--cyber-cyan)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">
              CyberShield
            </h1>
            <p className="text-muted-foreground text-sm">
              Smart Attack Detection System
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isRunning ? 'animate-pulse bg-[var(--cyber-green)]' : 'bg-muted-foreground'
            }`}
          />
          <span className="text-muted-foreground text-sm">
            {isRunning ? 'Monitoring Active' : 'Monitoring Paused'}
          </span>
        </div>
      </header>

      {/* Demo Controls */}
      <div className="mb-6">
        <DemoControls
          isRunning={isRunning}
          onToggleSimulation={handleToggleSimulation}
          onTriggerAttack={handleTriggerAttack}
          onReset={handleReset}
        />
      </div>

      {/* Stats Cards */}
      <div className="mb-6">
        <StatsCards stats={stats} />
      </div>

      {/* Main Content Grid */}
      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        {/* Traffic Chart - takes 2 columns */}
        <div className="lg:col-span-2">
          <TrafficChart data={chartData} />
        </div>
        {/* Attack Feed */}
        <div>
          <AttackFeed alerts={alerts} />
        </div>
      </div>

      {/* Secondary Content Grid */}
      <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AttackDistribution data={generateAttackDistribution(events)} />
        <ThreatGauge score={stats.averageThreatScore} />
        <div className="md:col-span-2 lg:col-span-1">
          {/* Placeholder for additional widget */}
          <div className="glass-card flex h-full flex-col items-center justify-center rounded-xl p-6">
            <div className="mb-4 rounded-full bg-[var(--cyber-cyan)]/20 p-4 glow-pulse">
              <Shield className="h-8 w-8 text-[var(--cyber-cyan)]" />
            </div>
            <p className="text-center text-muted-foreground">
              AI-powered anomaly detection active
            </p>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Analyzing {events.length} traffic events
            </p>
          </div>
        </div>
      </div>

      {/* Traffic Table */}
      <TrafficTable events={events} />

      {/* Footer */}
      <footer className="mt-8 text-center text-muted-foreground text-xs">
        <p>CyberShield - Real-time Network Security Monitoring</p>
      </footer>
    </div>
  )
}
