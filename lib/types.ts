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
