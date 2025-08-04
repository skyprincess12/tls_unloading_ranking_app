import { NextResponse } from "next/server"
import { LocationService } from "@/lib/location-service"

export async function GET() {
  try {
    const rankings = await LocationService.getRankings()
    return NextResponse.json(rankings)
  } catch (error) {
    console.error("Error fetching rankings:", error)
    return NextResponse.json({ error: "Failed to fetch rankings" }, { status: 500 })
  }
}

export async function POST() {
  try {
    await LocationService.recalculateAllMetrics()
    const rankings = await LocationService.getRankings()
    return NextResponse.json(rankings)
  } catch (error) {
    console.error("Error recalculating rankings:", error)
    return NextResponse.json({ error: "Failed to recalculate rankings" }, { status: 500 })
  }
}
