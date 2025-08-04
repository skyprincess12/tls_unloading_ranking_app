import { Suspense } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LocationService } from "@/lib/location-service"
import { LocationForm } from "@/components/location-form"
import { RankingsTable } from "@/components/rankings-table"
import { StatisticsCards } from "@/components/statistics-cards"
import { ActionButtons } from "@/components/action-buttons"

async function LocationsData() {
  const locations = LocationService.getAllLocations()

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg mb-6">
        <h1 className="text-3xl font-bold mb-2">TLS Cost Input & Ranking System</h1>
        <p className="text-blue-100">
          Input transportation costs and calculate efficiency rankings | Crop Year 2024-2025
        </p>
      </div>

      <Tabs defaultValue="input" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">Cost Input</TabsTrigger>
          <TabsTrigger value="ranking">Efficiency Ranking</TabsTrigger>
          <TabsTrigger value="analysis">Cost Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cost Input</CardTitle>
              <CardDescription>
                Enter the cost breakdown for each unloading point. LKGTC values are required for efficiency calculation.
                All monetary values should be in Philippine Pesos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locations.map((location) => (
                  <LocationForm key={location.id} location={location} />
                ))}
              </div>

              <ActionButtons />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ranking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Efficiency Rankings</CardTitle>
              <CardDescription>
                Locations are ranked by efficiency score (LKGTC ÷ Cost per LKG). Higher scores indicate better
                efficiency.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RankingsTable locations={locations} />
              <StatisticsCards locations={locations} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cost Analysis</CardTitle>
              <CardDescription>Detailed breakdown of cost components and trends across all locations.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Regional Comparison</h3>
                  <div className="space-y-2">
                    {["NORTH", "SOUTH"].map((region) => {
                      const regionLocations = locations.filter((loc) => loc.region === region && loc.lkgtc > 0)
                      const avgEfficiency =
                        regionLocations.length > 0
                          ? regionLocations.reduce((sum, loc) => sum + loc.efficiency_score, 0) / regionLocations.length
                          : 0
                      const totalCapacity = regionLocations.reduce((sum, loc) => sum + loc.lkgtc, 0)

                      return (
                        <div key={region} className="p-3 border rounded-lg">
                          <div className="font-medium">{region} Region</div>
                          <div className="text-sm text-gray-600">
                            Locations: {regionLocations.length} | Avg Efficiency: {avgEfficiency.toFixed(2)} | Total
                            LKGTC: {totalCapacity.toLocaleString()}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Top Performers</h3>
                  <div className="space-y-2">
                    {locations
                      .filter((loc) => loc.lkgtc > 0)
                      .slice(0, 5)
                      .map((location, index) => (
                        <div key={location.id} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">
                              #{index + 1} {location.name}
                            </div>
                            <div className="text-sm font-bold text-green-600">
                              {location.efficiency_score.toFixed(2)}
                            </div>
                          </div>
                          <div className="text-sm text-gray-600">
                            Total: ₱{location.total_cost.toFixed(2)} | Per LKG: ₱{location.cost_per_lkg.toFixed(4)}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto p-6 max-w-7xl">
          <div className="animate-pulse">
            <div className="bg-gray-300 h-32 rounded-lg mb-6"></div>
            <div className="space-y-4">
              <div className="bg-gray-200 h-20 rounded"></div>
              <div className="bg-gray-200 h-40 rounded"></div>
            </div>
          </div>
        </div>
      }
    >
      <LocationsData />
    </Suspense>
  )
}
