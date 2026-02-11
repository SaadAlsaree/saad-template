import { toast } from "sonner"

export function showToast(message: string, type?: "success" | "error" | "warning" | "info") {
  switch (type) {
    case "success":
      toast.success(message)
      break
    case "error":
      toast.error(message)
      break
    case "warning":
      toast.warning(message)
      break
    case "info":
      toast(message)
      break
    default:
      toast(message)
  }
}

export function showSuccessToast(message: string) {
  toast.success(message)
}

export function showErrorToast(message: string) {
  toast.error(message)
}

export function showWarningToast(message: string) {
  toast.warning(message)
}

export function showInfoToast(message: string) {
  toast.info(message)
}

export function showLoadingToast(message: string, promise: Promise<unknown>) {
  return toast.promise(promise, {
    loading: message,
    success: (data) => "Operation successful",
    error: (error) => "Operation failed",
  })
}
