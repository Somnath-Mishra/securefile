"use client"

import type React from "react"

import { useCallback } from "react"
import { Upload, FileIcon, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FileSelectorProps {
  file: File | null
  onFileSelect: (file: File | null) => void
  disabled?: boolean
}

export default function FileSelector({ file, onFileSelect, disabled }: FileSelectorProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      if (disabled) return

      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) {
        if (droppedFile.size > 200 * 1024 * 1024) {
          alert("File size must be less than 200MB")
          return
        }
        onFileSelect(droppedFile)
      }
    },
    [onFileSelect, disabled],
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0]
      if (selectedFile) {
        if (selectedFile.size > 200 * 1024 * 1024) {
          alert("File size must be less than 200MB")
          return
        }
        onFileSelect(selectedFile)
      }
    },
    [onFileSelect],
  )

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB"
    return (bytes / (1024 * 1024)).toFixed(2) + " MB"
  }

  return (
    <div className="space-y-4">
      {!file ? (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
            disabled
              ? "border-muted bg-muted/20 cursor-not-allowed"
              : "border-border hover:border-primary/50 cursor-pointer bg-muted/30",
          )}
        >
          <input type="file" id="file-input" className="hidden" onChange={handleFileInput} disabled={disabled} />
          <label htmlFor="file-input" className={cn("cursor-pointer", disabled && "cursor-not-allowed")}>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-medium mb-1">Drop your file here or click to browse</p>
                <p className="text-sm text-muted-foreground">Maximum file size: 200MB</p>
              </div>
            </div>
          </label>
        </div>
      ) : (
        <div className="border rounded-lg p-4 bg-muted/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileIcon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatFileSize(file.size)} • {file.type || "Unknown type"}
              </p>
            </div>
            {!disabled && (
              <Button variant="ghost" size="icon" onClick={() => onFileSelect(null)} className="flex-shrink-0">
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
