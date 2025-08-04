import { type NextRequest, NextResponse } from "next/server"
import { LocationService } from "@/lib/location-service"

export async function GET() {
  try {
    const locations = await LocationService.getAllLocations()
    return NextResponse.json(locations)
  } catch (error) {
    console.error("Error fetching locations:", error)
    return NextResponse.json({ error: "Failed to fetch locations" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const location = await LocationService.createLocation(data)
    return NextResponse.json(location, { status: 201 })
  } catch (error) {
    console.error("Error creating location:", error)
    return NextResponse.json({ error: "Failed to create location" }, { status: 500 })
  }
}
