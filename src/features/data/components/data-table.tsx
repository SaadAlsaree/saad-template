"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { MoreVertical } from "lucide-react"
import { useTranslation } from "react-i18next"

import type { Invoice } from "../types/data.types"

interface DataTableProps {
  data: Invoice[]
}

export function DataTable({ data }: DataTableProps) {
  const { t } = useTranslation()

  const getStatusVariant = (status: Invoice["status"]) => {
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

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("data.invoiceId") || "Invoice ID"}</TableHead>
            <TableHead>{t("data.customer") || "Customer"}</TableHead>
            <TableHead>{t("data.amount") || "Amount"}</TableHead>
            <TableHead>{t("users.status") || "Status"}</TableHead>
            <TableHead>{t("data.date") || "Date"}</TableHead>
            <TableHead className="text-right">{t("users.actions") || "Actions"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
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
  )
}
