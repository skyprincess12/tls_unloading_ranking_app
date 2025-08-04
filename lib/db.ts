import { neon } from "@neondatabase/serverless"

// Use a fallback for development/preview environments
const databaseUrl =
  process.env.DATABASE_URL || process.env.POSTGRES_URL || "postgresql://user:password@localhost:5432/tls_ranking"

if (!databaseUrl || databaseUrl === "postgresql://user:password@localhost:5432/tls_ranking") {
  console.warn("DATABASE_URL not configured. Using mock data for preview.")
}

const sql = neon(databaseUrl)

export interface Location {
  id: number
  name: string
  region: string
  barangay_fee: number
  rental_rate: number
  tls_opn: number
  drivers_hauler: number
  fuel_cons: number
  diesel_price: number
  fuel_cost: number
  ta_inc: number
  lkgtc: number
  total_cost: number
  cost_per_lkg: number
  efficiency_score: number
  created_at: string
  updated_at: string
}

export interface LocationInput {
  name: string
  region: string
  barangay_fee?: number
  rental_rate?: number
  tls_opn?: number
  drivers_hauler?: number
  fuel_cons?: number
  diesel_price?: number
  ta_inc?: number
  lkgtc?: number
}

export interface LocationUpdate extends Partial<LocationInput> {
  id: number
}

// Calculate derived values
export function calculateLocationMetrics(location: Partial<Location>) {
  const fuel_cost = (location.fuel_cons || 0) * (location.diesel_price || 0)

  const total_cost =
    (location.barangay_fee || 0) +
    (location.rental_rate || 0) +
    (location.tls_opn || 0) +
    (location.drivers_hauler || 0) +
    (location.fuel_cons || 0) +
    (location.diesel_price || 0) +
    fuel_cost +
    (location.ta_inc || 0)

  const cost_per_lkg = (location.lkgtc || 0) > 0 ? total_cost / (location.lkgtc || 1) : 0
  const efficiency_score = cost_per_lkg > 0 ? (location.lkgtc || 0) / cost_per_lkg : 0

  return {
    fuel_cost,
    total_cost,
    cost_per_lkg,
    efficiency_score,
  }
}

export { sql }
