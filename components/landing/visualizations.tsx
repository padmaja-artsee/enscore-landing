"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Cell
} from "recharts"

const barData = [
  { name: "CPD-101", score: 0.92 },
  { name: "CPD-102", score: 0.87 },
  { name: "CPD-103", score: 0.78 },
  { name: "CPD-104", score: 0.71 },
  { name: "CPD-105", score: 0.65 },
  { name: "CPD-106", score: 0.58 },
  { name: "CPD-107", score: 0.45 },
  { name: "CPD-108", score: 0.32 },
]

const radarData = [
  { property: "Potency", value: 85 },
  { property: "Selectivity", value: 72 },
  { property: "Solubility", value: 90 },
  { property: "Permeability", value: 68 },
  { property: "Stability", value: 78 },
  { property: "Safety", value: 82 },
]

const heatmapData = [
  [0.9, 0.7, 0.3, 0.8, 0.5],
  [0.6, 0.85, 0.4, 0.7, 0.9],
  [0.4, 0.5, 0.95, 0.6, 0.3],
  [0.8, 0.6, 0.5, 0.75, 0.7],
]

function getHeatmapColor(value: number): string {
  if (value >= 0.8) return "bg-accent"
  if (value >= 0.6) return "bg-accent/70"
  if (value >= 0.4) return "bg-accent/40"
  return "bg-accent/20"
}

const outputTypes = [
  "Rankings",
  "Heatmaps", 
  "Radar Charts",
  "Distributions",
  "Genealogy",
  "Structure Views",
  "Tiered Scoring",
  "Full Data Export"
]

export function Visualizations() {
  return (
    <section className="border-t border-border bg-gradient-to-b from-card via-card to-green-50/20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Output Formats
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Visualize Scores Your Way
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From ranked tables to interactive heatmaps, get the views that matter for your decisions.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {outputTypes.map((type) => (
            <Badge key={type} variant="secondary" className="px-3 py-1">
              {type}
            </Badge>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Ranking Chart */}
          <Card className="border-l-4 border-l-blue-400 bg-gradient-to-br from-blue-50/50 to-transparent p-6">
            <h3 className="mb-4 text-sm font-medium text-muted-foreground">
              Compound Ranking
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 20 }}>
                  <XAxis type="number" domain={[0, 1]} tick={{ fontSize: 11 }} />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    tick={{ fontSize: 11 }} 
                    width={60}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {barData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.score >= 0.7 ? "var(--accent)" : "var(--primary)"} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Radar Chart */}
          <Card className="border-l-4 border-l-green-400 bg-gradient-to-br from-green-50/50 to-transparent p-6">
            <h3 className="mb-4 text-sm font-medium text-muted-foreground">
              Property Profile
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis 
                    dataKey="property" 
                    tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  />
                  <Radar
                    name="Profile"
                    dataKey="value"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Heatmap */}
          <Card className="border-l-4 border-l-amber-400 bg-gradient-to-br from-amber-50/50 to-transparent p-6">
            <h3 className="mb-4 text-sm font-medium text-muted-foreground">
              SAR Heatmap
            </h3>
            <div className="flex h-64 flex-col justify-center">
              <div className="space-y-1">
                {heatmapData.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-1">
                    {row.map((value, colIndex) => (
                      <div
                        key={colIndex}
                        className={`flex h-12 flex-1 items-center justify-center rounded text-xs font-medium text-accent-foreground ${getHeatmapColor(value)}`}
                      >
                        {value.toFixed(2)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Low</span>
                <div className="flex gap-1">
                  <div className="h-3 w-6 rounded bg-accent/20" />
                  <div className="h-3 w-6 rounded bg-accent/40" />
                  <div className="h-3 w-6 rounded bg-accent/70" />
                  <div className="h-3 w-6 rounded bg-accent" />
                </div>
                <span>High</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
