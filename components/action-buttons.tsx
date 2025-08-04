"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  createLocationAction,
  clearAllDataAction,
  exportToCSVAction,
  recalculateRankingsAction,
} from "@/app/actions/location-actions"
import { toast } from "@/hooks/use-toast"
import { Plus, Trash2, Download, Calculator } from "lucide-react"

export function ActionButtons() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newLocation, setNewLocation] = useState({
    name: "",
    region: "NORTH",
  })

  const handleAddLocation = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newLocation.name.trim()) {
      toast({
        title: "Error",
        description: "Location name is required",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const result = await createLocationAction(newLocation)
      if (result.success) {
        toast({
          title: "Success",
          description: "Location added successfully",
        })
        setIsDialogOpen(false)
        setNewLocation({ name: "", region: "NORTH" })
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to add location",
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

  const handleClearAll = async () => {
    if (!confirm("Are you sure you want to clear all data? This cannot be undone.")) return

    setIsLoading(true)
    try {
      const result = await clearAllDataAction()
      if (result.success) {
        toast({
          title: "Success",
          description: "All data cleared successfully",
        })
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to clear data",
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

  const handleExportCSV = async () => {
    setIsLoading(true)
    try {
      const result = await exportToCSVAction()
      if (result.success && result.data) {
        const blob = new Blob([result.data], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `TLS_Cost_Rankings_${new Date().toISOString().split("T")[0]}.csv`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)

        toast({
          title: "Success",
          description: "CSV exported successfully",
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to export CSV",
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

  const handleRecalculate = async () => {
    setIsLoading(true)
    try {
      const result = await recalculateRankingsAction()
      if (result.success) {
        toast({
          title: "Success",
          description: "Rankings recalculated successfully",
        })
        window.location.reload()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to recalculate rankings",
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

  return (
    <div className="flex flex-wrap gap-2 mt-6">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Location
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Location</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddLocation} className="space-y-4">
            <div>
              <Label htmlFor="location-name">Location Name</Label>
              <Input
                id="location-name"
                value={newLocation.name}
                onChange={(e) => setNewLocation((prev) => ({ ...prev, name: e.target.value.toUpperCase() }))}
                placeholder="Enter location name"
                required
              />
            </div>
            <div>
              <Label htmlFor="location-region">Region</Label>
              <Select
                value={newLocation.region}
                onValueChange={(value) => setNewLocation((prev) => ({ ...prev, region: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NORTH">NORTH</SelectItem>
                  <SelectItem value="SOUTH">SOUTH</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Adding..." : "Add Location"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Button onClick={handleRecalculate} disabled={isLoading} className="bg-green-600 hover:bg-green-700">
        <Calculator className="h-4 w-4 mr-2" />
        Calculate All Rankings
      </Button>

      <Button onClick={handleExportCSV} disabled={isLoading} variant="outline">
        <Download className="h-4 w-4 mr-2" />
        Export to CSV
      </Button>

      <Button onClick={handleClearAll} disabled={isLoading} variant="destructive">
        <Trash2 className="h-4 w-4 mr-2" />
        Clear All Data
      </Button>
    </div>
  )
}
