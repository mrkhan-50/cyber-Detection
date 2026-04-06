export type AttackType = 'brute_force' | 'sql_injection' | 'xss' | 'ddos' | 'normal'

export interface TrafficEvent {
  id: string
  timestamp: Date
  sourceIP: string
  destinationIP: string
  protocol: 'TCP' | 'UDP' | 'HTTP' | 'HTTPS'
  port: number
  bytesIn: number
  bytesOut: number
  attackType: AttackType
  threatScore: number
  country: string
  blocked: boolean
}

export interface AttackAlert {
  id: string
  timestamp: Date
  attackType: AttackType
  sourceIP: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
  blocked: boolean
}

export interface TrafficStats {
  totalRequests: number
  blockedRequests: number
  attacksDetected: number
  averageThreatScore: number
  bytesProcessed: number
  activeConnections: number
}

export interface ChartDataPoint {
  time: string
  normal: number
  suspicious: number
  attacks: number
}

export const ATTACK_LABELS: Record<AttackType, string> = {
  brute_force: 'Brute Force',
  sql_injection: 'SQL Injection',
  xss: 'XSS Attack',
  ddos: 'DDoS Attack',
  normal: 'Normal Traffic',
}

export const ATTACK_COLORS: Record<AttackType, string> = {
  brute_force: 'var(--cyber-purple)',
  sql_injection: 'var(--cyber-red)',
  xss: 'var(--cyber-yellow)',
  ddos: 'var(--cyber-cyan)',
  normal: 'var(--cyber-green)',
}

export const SEVERITY_COLORS: Record<AttackAlert['severity'], string> = {
  low: 'var(--cyber-green)',
  medium: 'var(--cyber-yellow)',
  high: 'var(--cyber-red)',
  critical: 'var(--destructive)',
}
