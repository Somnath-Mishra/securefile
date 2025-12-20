"use client"

import { CheckCircle, XCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface StatusBarProps {
  status: "idle" | "processing" | "success" | "error"
  message?: string
  progress?: number
  duration?: number
}

export default function StatusBar({ status, message, progress, duration }: StatusBarProps) {
  if (status === "idle") return null

  return (
    <Alert
      className={
        status === "success"
          ? "border-green-500/50 bg-green-500/10"
          : status === "error"
            ? "border-destructive/50 bg-destructive/10"
            : "border-primary/50 bg-primary/10"
      }
    >
      <div className="flex items-start gap-3">
        {status === "processing" && <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0 mt-0.5" />}
        {status === "success" && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />}
        {status === "error" && <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />}

        <div className="flex-1">
          <AlertDescription className="text-sm">
            {message}
            {duration !== undefined && status === "success" && (
              <span className="text-muted-foreground ml-2">({duration}ms)</span>
            )}
          </AlertDescription>
          {status === "processing" && progress !== undefined && (
            <div className="mt-2 w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </Alert>
  )
}
