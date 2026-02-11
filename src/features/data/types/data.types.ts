export interface Invoice {
  id: string
  customer: string
  amount: string
  status: InvoiceStatus
  date: string
}

export type InvoiceStatus = "Paid" | "Pending" | "Overdue"

export interface DataFilters {
  searchQuery: string
}
