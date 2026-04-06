import type { TrafficEvent, AttackAlert, AttackType, ChartDataPoint } from './cyber-types'

const COUNTRIES = ['US', 'CN', 'RU', 'DE', 'BR', 'IN', 'GB', 'FR', 'JP', 'KR']
const PROTOCOLS = ['TCP', 'UDP', 'HTTP', 'HTTPS'] as const
const PORTS = [80, 443, 22, 3306, 5432, 8080, 21, 25, 53, 3389]

function randomIP(): string {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
}

function randomElement<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateThreatScore(attackType: AttackType): number {
  switch (attackType) {
    case 'ddos':
      return 70 + Math.floor(Math.random() * 30)
    case 'sql_injection':
      return 80 + Math.floor(Math.random() * 20)
    case 'xss':
      return 60 + Math.floor(Math.random() * 30)
    case 'brute_force':
      return 50 + Math.floor(Math.random() * 40)
    case 'normal':
      return Math.floor(Math.random() * 20)
    default:
      return 0
  }
}

function generateDescription(attackType: AttackType, sourceIP: string): string {
  switch (attackType) {
    case 'brute_force':
      return `Multiple failed login attempts detected from ${sourceIP}`
    case 'sql_injection':
      return `Malicious SQL query pattern detected in request from ${sourceIP}`
    case 'xss':
      return `Cross-site scripting attempt blocked from ${sourceIP}`
    case 'ddos':
      return `Abnormal traffic volume detected from ${sourceIP}`
    default:
      return `Normal traffic from ${sourceIP}`
  }
}

function getSeverity(threatScore: number): AttackAlert['severity'] {
  if (threatScore >= 90) return 'critical'
  if (threatScore >= 70) return 'high'
  if (threatScore >= 50) return 'medium'
  return 'low'
}

export function generateTrafficEvent(forceAttack?: AttackType): TrafficEvent {
  // If forceAttack is provided, create an attack event. Otherwise, create normal traffic only
  const attackType: AttackType = forceAttack || 'normal'
  const threatScore = generateThreatScore(attackType)
  const blocked = threatScore > 60 && Math.random() > 0.3

  return {
    id: crypto.randomUUID(),
    timestamp: new Date(),
    sourceIP: randomIP(),
    destinationIP: randomIP(),
    protocol: randomElement(PROTOCOLS),
    port: randomElement(PORTS),
    bytesIn: Math.floor(Math.random() * 10000),
    bytesOut: Math.floor(Math.random() * 50000),
    attackType,
    threatScore,
    country: randomElement(COUNTRIES),
    blocked,
  }
}

export function generateAlert(event: TrafficEvent): AttackAlert | null {
  if (event.attackType === 'normal') return null

  return {
    id: crypto.randomUUID(),
    timestamp: event.timestamp,
    attackType: event.attackType,
    sourceIP: event.sourceIP,
    severity: getSeverity(event.threatScore),
    description: generateDescription(event.attackType, event.sourceIP),
    blocked: event.blocked,
  }
}

export function generateInitialChartData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = []
  const now = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 2000)
    data.push({
      time: time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      normal: Math.floor(Math.random() * 80) + 20,
      suspicious: Math.floor(Math.random() * 30),
      attacks: Math.floor(Math.random() * 10),
    })
  }
  
  return data
}

export function updateChartData(
  data: ChartDataPoint[],
  newNormal: number,
  newSuspicious: number,
  newAttacks: number
): ChartDataPoint[] {
  const now = new Date()
  const newPoint: ChartDataPoint = {
    time: now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    normal: newNormal,
    suspicious: newSuspicious,
    attacks: newAttacks,
  }
  
  return [...data.slice(1), newPoint]
}

export function generateAttackDistribution(events: TrafficEvent[]): { name: string; value: number; fill: string }[] {
  const attackCounts: Record<string, number> = {
    brute_force: 0,
    sql_injection: 0,
    xss: 0,
    ddos: 0,
  }
  
  events.forEach(event => {
    if (event.attackType !== 'normal') {
      attackCounts[event.attackType]++
    }
  })
  
  return [
    { name: 'Brute Force', value: attackCounts.brute_force, fill: 'var(--chart-4)' },
    { name: 'SQL Injection', value: attackCounts.sql_injection, fill: 'var(--chart-3)' },
    { name: 'XSS', value: attackCounts.xss, fill: 'var(--chart-5)' },
    { name: 'DDoS', value: attackCounts.ddos, fill: 'var(--chart-1)' },
  ]
}
