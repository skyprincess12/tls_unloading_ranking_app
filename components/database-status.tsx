"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, Database } from "lucide-react"

export function DatabaseStatus() {
  const [isUsingMockData, setIsUsingMockData] = useState(false)

  useEffect(() => {
    // Check if we're using mock data by looking at environment
    const databaseUrl = process.env.NEXT_PUBLIC_DATABASE_URL || "mock"
    setIsUsingMockData(databaseUrl === "mock" || !databaseUrl.startsWith("postgresql://"))
  }, [])

  if (!isUsingMockData) return null

  return (
    <Alert className="mb-4 border-yellow-200 bg-yellow-50">
      <AlertTriangle className="h-4 w-4 text-yellow-600" />
      <AlertDescription className="text-yellow-800">
        <strong>Preview Mode:</strong> Database not configured. Using sample data for demonstration.
        <Database className="inline h-4 w-4 ml-1" />
        Connect a Neon database to persist your data.
      </AlertDescription>
    </Alert>
  )
}
