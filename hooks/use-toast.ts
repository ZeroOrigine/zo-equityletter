"use client"

// #4749: this hook took { title, description, variant } while EVERY call site
// in app/(dashboard) calls addToast(message, type) positionally, and every
// renderer reads toast.message and toast.type. So the object built here had
// none of the fields being read: every toast in the product rendered as an
// empty grey box. The shape below is the one the product actually uses.
import * as React from "react"

type ToastType = "success" | "error" | "info"

interface ToastItem {
  id: string
  message: string
  type: ToastType
}

let toastCount = 0

function useToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])

  const addToast = React.useCallback((message: string, type: ToastType = "info") => {
    const id = String(++toastCount)
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5000)
    return id
  }, [])

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return { toasts, addToast, removeToast }
}

export { useToast }
export type { ToastItem, ToastType }
