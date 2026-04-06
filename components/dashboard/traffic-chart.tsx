'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Area, AreaChart, XAxis, YAxis } from 'recharts'
import type { ChartDataPoint } from '@/lib/cyber-types'

interface TrafficChartProps {
  data: ChartDataPoint[]
}

const chartConfig = {
  normal: {
    label: 'Normal Traffic',
    color: 'var(--chart-2)',
  },
  suspicious: {
    label: 'Suspicious',
    color: 'var(--chart-5)',
  },
  attacks: {
    label: 'Attacks',
    color: 'var(--chart-3)',
  },
}

export function TrafficChart({ data }: TrafficChartProps) {
  return (
    <Card className="glass-card rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-foreground">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--cyber-cyan)]" />
          Real-Time Traffic Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="normalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="suspiciousGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-5)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--chart-5)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="attacksGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="var(--muted-foreground)"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="var(--muted-foreground)"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="normal"
              stroke="var(--chart-2)"
              strokeWidth={2}
              fill="url(#normalGradient)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="suspicious"
              stroke="var(--chart-5)"
              strokeWidth={2}
              fill="url(#suspiciousGradient)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="attacks"
              stroke="var(--chart-3)"
              strokeWidth={2}
              fill="url(#attacksGradient)"
              stackId="1"
            />
          </AreaChart>
        </ChartContainer>
        <div className="mt-4 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[var(--chart-2)]" />
            <span className="text-muted-foreground text-xs">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[var(--chart-5)]" />
            <span className="text-muted-foreground text-xs">Suspicious</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[var(--chart-3)]" />
            <span className="text-muted-foreground text-xs">Attacks</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
