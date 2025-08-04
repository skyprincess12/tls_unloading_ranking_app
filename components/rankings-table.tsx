"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Location } from "@/lib/types"

interface RankingsTableProps {
  locations: Location[]
}

export function RankingsTable({ locations }: RankingsTableProps) {
  const [rankings, setRankings] = useState<Location[]>([])

  useEffect(() => {
    // Sort by efficiency score (LKGTC / Cost per LKG) in descending order
    const sorted = [...locations].filter((loc) => loc.lkgtc > 0).sort((a, b) => b.efficiency_score - a.efficiency_score)
    setRankings(sorted)
  }, [locations])

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Badge className="bg-yellow-500 text-yellow-900">🥇 #{rank}</Badge>
    if (rank === 2) return <Badge className="bg-gray-400 text-gray-900">🥈 #{rank}</Badge>
    if (rank === 3) return <Badge className="bg-orange-600 text-white">🥉 #{rank}</Badge>
    if (rank <= 10) return <Badge className="bg-green-100 text-green-800">#{rank}</Badge>
    return <Badge variant="outline">#{rank}</Badge>
  }

  const getEfficiencyBadge = (score: number) => {
    if (score >= 4) return <Badge className="bg-green-600 text-white">Excellent</Badge>
    if (score >= 3) return <Badge className="bg-blue-600 text-white">Good</Badge>
    if (score >= 2) return <Badge className="bg-yellow-600 text-white">Average</Badge>
    return <Badge className="bg-red-600 text-white">Poor</Badge>
  }

  if (rankings.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No data available. Please add locations and calculate rankings.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">Rank</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">LKGTC</TableHead>
            <TableHead className="text-right">Total Cost</TableHead>
            <TableHead className="text-right">Cost per LKG</TableHead>
            <TableHead className="text-center">Efficiency Score</TableHead>
            <TableHead className="text-right">T A & Inc</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rankings.map((location, index) => (
            <TableRow key={location.id} className="hover:bg-gray-50">
              <TableCell>{getRankBadge(index + 1)}</TableCell>
              <TableCell className="font-semibold">{location.name}</TableCell>
              <TableCell>
                <Badge variant="outline">{location.region}</Badge>
              </TableCell>
              <TableCell className="text-right font-mono">{location.lkgtc.toLocaleString()}</TableCell>
              <TableCell className="text-right font-mono">₱{location.total_cost.toFixed(2)}</TableCell>
              <TableCell className="text-right font-mono">₱{location.cost_per_lkg.toFixed(4)}</TableCell>
              <TableCell className="text-center">
                <div className="flex flex-col items-center gap-1">
                  <span className="font-bold text-lg">{location.efficiency_score.toFixed(2)}</span>
                  {getEfficiencyBadge(location.efficiency_score)}
                </div>
              </TableCell>
              <TableCell className="text-right font-mono">₱{location.ta_inc.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
