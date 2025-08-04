"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Location } from "@/lib/types"

interface StatisticsCardsProps {
  locations: Location[]
}

export function StatisticsCards({ locations }: StatisticsCardsProps) {
  const [stats, setStats] = useState({
    totalLocations: 0,
    avgEfficiency: 0,
    bestLocation: "N/A",
    totalCapacity: 0,
    maxEfficiency: 0,
    minEfficiency: 0,
  })

  useEffect(() => {
    const validLocations = locations.filter((loc) => loc.lkgtc > 0)

    if (validLocations.length === 0) {
      setStats({
        totalLocations: 0,
        avgEfficiency: 0,
        bestLocation: "N/A",
        totalCapacity: 0,
        maxEfficiency: 0,
        minEfficiency: 0,
      })
      return
    }

    const totalCapacity = validLocations.reduce((sum, loc) => sum + loc.lkgtc, 0)
    const avgEfficiency = validLocations.reduce((sum, loc) => sum + loc.efficiency_score, 0) / validLocations.length
    const sortedByEfficiency = [...validLocations].sort((a, b) => b.efficiency_score - a.efficiency_score)
    const bestLocation = sortedByEfficiency[0]?.name || "N/A"
    const maxEfficiency = sortedByEfficiency[0]?.efficiency_score || 0
    const minEfficiency = sortedByEfficiency[sortedByEfficiency.length - 1]?.efficiency_score || 0

    setStats({
      totalLocations: validLocations.length,
      avgEfficiency,
      bestLocation,
      totalCapacity,
      maxEfficiency,
      minEfficiency,
    })
  }, [locations])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Total Locations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">{stats.totalLocations}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Avg Efficiency Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{stats.avgEfficiency.toFixed(2)}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Most Efficient</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-lg font-bold text-purple-600 truncate">{stats.bestLocation}</div>
          <div className="text-sm text-gray-500">Score: {stats.maxEfficiency.toFixed(2)}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Total LKGTC</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-orange-600">{stats.totalCapacity.toLocaleString()}</div>
        </CardContent>
      </Card>
    </div>
  )
}
