"use client"
import { FileX } from "lucide-react"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
  EmptyContent,
} from "@/components/ui/empty"
import { Button } from "@/components/ui/button"
import { useTranslation } from "react-i18next"

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ 
  title, 
  description, 
  actionLabel, 
  onAction 
}: EmptyStateProps) {
  const { t } = useTranslation()

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileX className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>{title || t("data.emptyTitle") || "No data found"}</EmptyTitle>
        <EmptyContent>
          <EmptyDescription>
            {description || t("data.emptyDescription") || "There is no data to display at the moment."}
          </EmptyDescription>
          {actionLabel && onAction && (
            <Button onClick={onAction} variant="default">
              {actionLabel}
            </Button>
          )}
        </EmptyContent>
      </EmptyHeader>
    </Empty>
  )
}
