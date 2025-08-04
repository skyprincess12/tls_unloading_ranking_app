"use server"

import { LocationService } from "@/lib/location-service"
import type { LocationInput, LocationUpdate } from "@/lib/types"
import { revalidatePath } from "next/cache"

export async function createLocationAction(data: LocationInput) {
  try {
    const location = LocationService.createLocation(data)
    revalidatePath("/")
    return { success: true, data: location }
  } catch (error) {
    console.error("Error creating location:", error)
    return { success: false, error: "Failed to create location" }
  }
}

export async function updateLocationAction(data: LocationUpdate) {
  try {
    const location = LocationService.updateLocation(data)
    revalidatePath("/")
    return { success: true, data: location }
  } catch (error) {
    console.error("Error updating location:", error)
    return { success: false, error: "Failed to update location" }
  }
}

export async function deleteLocationAction(id: number) {
  try {
    const success = LocationService.deleteLocation(id)
    if (success) {
      revalidatePath("/")
      return { success: true }
    }
    return { success: false, error: "Location not found" }
  } catch (error) {
    console.error("Error deleting location:", error)
    return { success: false, error: "Failed to delete location" }
  }
}

export async function recalculateRankingsAction() {
  try {
    LocationService.recalculateAllMetrics()
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error recalculating rankings:", error)
    return { success: false, error: "Failed to recalculate rankings" }
  }
}

export async function clearAllDataAction() {
  try {
    LocationService.clearAllData()
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error clearing data:", error)
    return { success: false, error: "Failed to clear data" }
  }
}

export async function exportToCSVAction() {
  try {
    const csvContent = LocationService.exportToCSV()
    return { success: true, data: csvContent }
  } catch (error) {
    console.error("Error exporting CSV:", error)
    return { success: false, error: "Failed to export CSV" }
  }
}
