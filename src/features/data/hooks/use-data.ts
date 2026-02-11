"use client"

import { useMemo, useState } from "react"

import type { Invoice, DataFilters } from "../types/data.types"

export function useData() {
  const [filters, setFilters] = useState<DataFilters>({
    searchQuery: ""
  })

  const invoices = useMemo<Invoice[]>(() => [
    { id: "INV-001", customer: "John Doe", amount: "$120.00", status: "Paid", date: "2024-02-01" },
    { id: "INV-002", customer: "Jane Smith", amount: "$250.00", status: "Pending", date: "2024-02-02" },
    { id: "INV-003", customer: "Bob Johnson", amount: "$75.00", status: "Paid", date: "2024-02-03" },
    { id: "INV-004", customer: "Alice Brown", amount: "$300.00", status: "Overdue", date: "2024-01-28" },
    { id: "INV-005", customer: "Charlie Davis", amount: "$180.00", status: "Paid", date: "2024-02-04" },
    { id: "INV-006", customer: "Diana Wilson", amount: "$95.00", status: "Pending", date: "2024-02-05" },
    { id: "INV-007", customer: "Eve Miller", amount: "$450.00", status: "Paid", date: "2024-02-06" },
    { id: "INV-008", customer: "Frank Garcia", amount: "$200.00", status: "Pending", date: "2024-02-07" }
  ], [])

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) =>
      invoice.customer.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      invoice.id.toLowerCase().includes(filters.searchQuery.toLowerCase())
    )
  }, [invoices, filters])

  return {
    invoices: filteredInvoices,
    filters,
    setFilters
  }
}
