"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { Search, Download, Filter, MoreVertical } from "lucide-react"
import { useTranslation } from "react-i18next"

const tableData = [
  { id: "INV-001", customer: "John Doe", amount: "$120.00", status: "Paid", date: "2024-02-01" },
  { id: "INV-002", customer: "Jane Smith", amount: "$250.00", status: "Pending", date: "2024-02-02" },
  { id: "INV-003", customer: "Bob Johnson", amount: "$75.00", status: "Paid", date: "2024-02-03" },
  { id: "INV-004", customer: "Alice Brown", amount: "$300.00", status: "Overdue", date: "2024-01-28" },
  { id: "INV-005", customer: "Charlie Davis", amount: "$180.00", status: "Paid", date: "2024-02-04" },
  { id: "INV-006", customer: "Diana Wilson", amount: "$95.00", status: "Pending", date: "2024-02-05" },
  { id: "INV-007", customer: "Eve Miller", amount: "$450.00", status: "Paid", date: "2024-02-06" },
  { id: "INV-008", customer: "Frank Garcia", amount: "$200.00", status: "Pending", date: "2024-02-07" },
]

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Paid":
      return "default"
    case "Pending":
      return "secondary"
    case "Overdue":
      return "destructive"
    default:
      return "default"
  }
}

export default function DataTablesPage() {
  const { t } = useTranslation()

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
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("common.search")}
            className="pl-9"
          />
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("data.invoiceId")}</TableHead>
              <TableHead>{t("data.customer")}</TableHead>
              <TableHead>{t("data.amount")}</TableHead>
              <TableHead>{t("users.status")}</TableHead>
              <TableHead>{t("data.date")}</TableHead>
              <TableHead className="text-right">{t("users.actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">{row.id}</TableCell>
                <TableCell>{row.customer}</TableCell>
                <TableCell>{row.amount}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(row.status) as "default" | "secondary" | "destructive"}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">{t("users.actions")}</span>
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t("users.actions")}</DropdownMenuLabel>
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit invoice</DropdownMenuItem>
                      <DropdownMenuItem>Mark as paid</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
