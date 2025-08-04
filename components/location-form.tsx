"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Location } from "@/lib/types"
import { updateLocationAction, deleteLocationAction } from "@/app/actions/location-actions"
import { toast } from "@/hooks/use-toast"
import { Trash2, Copy } from "lucide-react"

interface LocationFormProps {
  location: Location
  onUpdate?: () => void
}

export function LocationForm({ location, onUpdate }: LocationFormProps) {
  const [formData, setFormData] = useState(location)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: keyof Location, value: string) => {
    const numValue = Number.parseFloat(value) || 0
    setFormData((prev) => ({
      ...prev,
      [field]: numValue,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const result = await updateLocationAction(formData)
      if (result.success) {
        toast({
          title: "Success",
          description: "Location updated successfully",
        })
        onUpdate?.()
        // Force page refresh to show updated data
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to update location",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${location.name}?`)) return

    setIsLoading(true)
    try {
      const result = await deleteLocationAction(location.id)
      if (result.success) {
        toast({
          title: "Success",
          description: "Location deleted successfully",
        })
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to delete location",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Calculate derived values in real-time
  const fuelCost = formData.fuel_cons * formData.diesel_price
  const totalCost =
    formData.barangay_fee +
    formData.rental_rate +
    formData.tls_opn +
    formData.drivers_hauler +
    formData.fuel_cons +
    formData.diesel_price +
    fuelCost +
    formData.ta_inc
  const costPerLkg = formData.lkgtc > 0 ? totalCost / formData.lkgtc : 0
  const efficiencyScore = costPerLkg > 0 ? formData.lkgtc / costPerLkg : 0

  return (
    <Card className="mb-6">
      <CardHeader className="bg-gray-900 text-white">
        <div className="flex justify-between items-center">
          <CardTitle>{location.name}</CardTitle>
          <Badge variant="secondary">{location.region}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <Label htmlFor={`barangay_fee_${location.id}`}>Barangay Fee</Label>
              <Input
                id={`barangay_fee_${location.id}`}
                type="number"
                step="0.01"
                value={formData.barangay_fee}
                onChange={(e) => handleInputChange("barangay_fee", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`rental_rate_${location.id}`}>Rental Rate</Label>
              <Input
                id={`rental_rate_${location.id}`}
                type="number"
                step="0.01"
                value={formData.rental_rate}
                onChange={(e) => handleInputChange("rental_rate", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`tls_opn_${location.id}`}>TLS Opn</Label>
              <Input
                id={`tls_opn_${location.id}`}
                type="number"
                step="0.01"
                value={formData.tls_opn}
                onChange={(e) => handleInputChange("tls_opn", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`drivers_hauler_${location.id}`}>Drivers/Hauler</Label>
              <Input
                id={`drivers_hauler_${location.id}`}
                type="number"
                step="0.01"
                value={formData.drivers_hauler}
                onChange={(e) => handleInputChange("drivers_hauler", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`fuel_cons_${location.id}`}>Fuel Cons</Label>
              <Input
                id={`fuel_cons_${location.id}`}
                type="number"
                step="0.01"
                value={formData.fuel_cons}
                onChange={(e) => handleInputChange("fuel_cons", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`diesel_price_${location.id}`}>Diesel Price</Label>
              <Input
                id={`diesel_price_${location.id}`}
                type="number"
                step="0.01"
                value={formData.diesel_price}
                onChange={(e) => handleInputChange("diesel_price", e.target.value)}
              />
            </div>

            <div>
              <Label>Fuel Cost (Calculated)</Label>
              <Input
                type="number"
                step="0.01"
                value={fuelCost.toFixed(2)}
                readOnly
                className="bg-yellow-50 font-bold text-yellow-800"
              />
            </div>

            <div>
              <Label htmlFor={`ta_inc_${location.id}`}>T A & Inc</Label>
              <Input
                id={`ta_inc_${location.id}`}
                type="number"
                step="0.01"
                value={formData.ta_inc}
                onChange={(e) => handleInputChange("ta_inc", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={`lkgtc_${location.id}`}>LKGTC (Today)</Label>
              <Input
                id={`lkgtc_${location.id}`}
                type="number"
                value={formData.lkgtc}
                onChange={(e) => handleInputChange("lkgtc", e.target.value)}
                className="bg-blue-50 font-bold text-blue-800"
              />
            </div>

            <div>
              <Label>Total Cost (Calculated)</Label>
              <Input
                type="number"
                step="0.01"
                value={totalCost.toFixed(2)}
                readOnly
                className="bg-yellow-50 font-bold text-yellow-800"
              />
            </div>

            <div>
              <Label>Cost per LKG (Calculated)</Label>
              <Input
                type="number"
                step="0.01"
                value={costPerLkg.toFixed(4)}
                readOnly
                className="bg-yellow-50 font-bold text-yellow-800"
              />
            </div>

            <div>
              <Label>Efficiency Score (Calculated)</Label>
              <Input
                type="number"
                step="0.01"
                value={efficiencyScore.toFixed(4)}
                readOnly
                className="bg-yellow-50 font-bold text-yellow-800"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Updating..." : "Update Location"}
            </Button>
            <Button type="button" variant="outline" onClick={() => window.location.reload()}>
              <Copy className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={isLoading}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
