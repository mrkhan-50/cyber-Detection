'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell } from 'recharts'

interface AttackDistributionProps {
  data: { name: string; value: number; fill: string }[]
}

const chartConfig = {
  'Brute Force': { label: 'Brute Force', color: 'var(--chart-4)' },
  'SQL Injection': { label: 'SQL Injection', color: 'var(--chart-3)' },
  XSS: { label: 'XSS', color: 'var(--chart-5)' },
  DDoS: { label: 'DDoS', color: 'var(--chart-1)' },
}

export function AttackDistribution({ data }: AttackDistributionProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="glass-card rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-foreground">Attack Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[200px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} stroke="transparent" />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 flex flex-col items-center">
          <p className="text-muted-foreground text-sm">Total Attacks</p>
          <p className="text-3xl font-bold font-mono text-[var(--cyber-red)]">{total}</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-muted-foreground text-xs">
                {item.name}: {item.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
