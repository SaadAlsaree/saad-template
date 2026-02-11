"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Download, Filter } from "lucide-react"
import { useTranslation } from "react-i18next"
import { EmptyState } from "@/components/empty-state"

import { DataTable } from "./data-table"
import { useData } from "../hooks/use-data"

export function DataPage() {
  const { t } = useTranslation()
  const { invoices, filters, setFilters } = useData()

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t("data.title")}</h2>
          <p className="text-muted-foreground">
            {t("data.description")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            {t("common.export")} CSV
          </Button>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            {t("common.settings")}
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Input
            placeholder={t("data.invoiceId") || "Search by invoice ID or customer..."}
            value={filters.searchQuery}
            onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
          />
        </div>
      </div>

      {invoices.length === 0 ? (
        <EmptyState
          title={t("data.noResults") || "No results found"}
          description={t("data.noResultsDescription") || "Try adjusting your search or filters"}
        />
      ) : (
        <DataTable data={invoices} />
      )}
    </div>
  )
}
