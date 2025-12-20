"use client"

import { useState } from "react"
import FileSelector from "./file-selector"
import PasswordInput from "./password-input"
import StatusBar from "./status-bar"
import { Button } from "@/components/ui/button"
import { useCrypto } from "@/hooks/use-crypto"
import { trackEvent } from "@/utils/analytics"
import { Download } from "lucide-react"

export default function DecryptPanel() {
  const [file, setFile] = useState<File | null>(null)
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState<number>()

  const { decryptFile } = useCrypto()

  const handleDecrypt = async () => {
    if (!file || !password) {
      setStatus("error")
      setMessage("Please select an encrypted file and enter the password")
      return
    }

    const startTime = Date.now()
    setStatus("processing")
    setMessage("Decrypting your file...")
    setProgress(0)

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90))
      }, 200)

      const decryptedBlob = await decryptFile(file, password)
      clearInterval(progressInterval)
      setProgress(100)

      const durationMs = Date.now() - startTime
      setDuration(durationMs)

      // Download the decrypted file
      const url = URL.createObjectURL(decryptedBlob)
      const a = document.createElement("a")
      a.href = url
      // Remove .encrypted extension if present
      const originalName = file.name.endsWith(".encrypted") ? file.name.slice(0, -10) : file.name + ".decrypted"
      a.download = originalName
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setStatus("success")
      setMessage("File decrypted and downloaded successfully!")

      // Track analytics
      await trackEvent({
        action: "decrypt",
        fileType: file.type,
        fileSize: file.size,
        durationMs,
        success: true,
      })

      // Reset after success
      setTimeout(() => {
        setFile(null)
        setPassword("")
        setStatus("idle")
        setProgress(0)
      }, 3000)
    } catch (error) {
      setStatus("error")
      setMessage(
        error instanceof Error && error.message.includes("decrypt")
          ? "Decryption failed. Wrong password or corrupted file."
          : error instanceof Error
            ? error.message
            : "Decryption failed",
      )

      // Track failed attempt
      await trackEvent({
        action: "decrypt",
        fileType: file.type,
        fileSize: file.size,
        durationMs: Date.now() - startTime,
        success: false,
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Select File to Decrypt</h3>
        <FileSelector file={file} onFileSelect={setFile} disabled={status === "processing"} />
      </div>

      {file && (
        <PasswordInput
          password={password}
          onPasswordChange={setPassword}
          disabled={status === "processing"}
          label="Decryption Password"
        />
      )}

      {file && password && (
        <Button onClick={handleDecrypt} disabled={status === "processing"} className="w-full" size="lg">
          {status === "processing" ? (
            "Decrypting..."
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Decrypt & Download
            </>
          )}
        </Button>
      )}

      <StatusBar status={status} message={message} progress={progress} duration={duration} />
    </div>
  )
}
