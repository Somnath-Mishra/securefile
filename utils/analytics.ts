"use client"

interface AnalyticsEvent {
  action: "encrypt" | "decrypt"
  fileType: string
  fileSize: number
  durationMs: number
  success: boolean
}

/**
 * Gets or creates a unique user ID stored in localStorage
 */
function getUserId(): string {
  const STORAGE_KEY = "file-crypto-user-id"

  let userId = localStorage.getItem(STORAGE_KEY)

  if (!userId) {
    // Generate a unique ID
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem(STORAGE_KEY, userId)
  }

  return userId
}

/**
 * Tracks encryption/decryption events by sending to /track endpoint
 */
export async function trackEvent(event: AnalyticsEvent): Promise<void> {
  try {
    const userId = getUserId()

    const payload = {
      userId,
      fileType: event.fileType,
      fileSize: event.fileSize,
      action: event.action,
      durationMs: event.durationMs,
      success: event.success,
    }

    console.log("[securefile] Tracking event:", payload)

    // Send to analytics endpoint
    await fetch("/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
  } catch (error) {
    // Silently fail - don't break the app if analytics fails
    console.error("[securefile] Analytics tracking failed:", error)
  }
}
