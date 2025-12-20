"use client"

import { useState } from "react"
import FileSelector from "./file-selector"
import PasswordInput from "./password-input"
import StatusBar from "./status-bar"
import { Button } from "@/components/ui/button"
import { useCrypto } from "@/hooks/use-crypto"
import { trackEvent } from "@/utils/analytics"
import { Download } from "lucide-react"

export default function EncryptPanel() {
  const [file, setFile] = useState<File | null>(null)
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState<number>()

  const { encryptFile } = useCrypto()

  const handleEncrypt = async () => {
    if (!file || !password) {
      setStatus("error")
      setMessage("Please select a file and enter a password")
      return
    }

    const startTime = Date.now()
    setStatus("processing")
    setMessage("Encrypting your file...")
    setProgress(0)

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90))
      }, 200)

      const encryptedBlob = await encryptFile(file, password)
      clearInterval(progressInterval)
      setProgress(100)

      const durationMs = Date.now() - startTime
      setDuration(durationMs)

      // Download the encrypted file
      const url = URL.createObjectURL(encryptedBlob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${file.name}.encrypted`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setStatus("success")
      setMessage("File encrypted and downloaded successfully!")

      // Track analytics
      await trackEvent({
        action: "encrypt",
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
      setMessage(error instanceof Error ? error.message : "Encryption failed")

      // Track failed attempt
      await trackEvent({
        action: "encrypt",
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
        <h3 className="text-lg font-semibold mb-4">Select File to Encrypt</h3>
        <FileSelector file={file} onFileSelect={setFile} disabled={status === "processing"} />
      </div>

      {file && (
        <PasswordInput
          password={password}
          onPasswordChange={setPassword}
          disabled={status === "processing"}
          label="Encryption Password"
        />
      )}

      {file && password && (
        <Button onClick={handleEncrypt} disabled={status === "processing"} className="w-full" size="lg">
          {status === "processing" ? (
            "Encrypting..."
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Encrypt & Download
            </>
          )}
        </Button>
      )}

      <StatusBar status={status} message={message} progress={progress} duration={duration} />
    </div>
  )
}
