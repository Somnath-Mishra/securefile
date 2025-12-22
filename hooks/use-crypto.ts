"use client"

export function useCrypto() {
  /**
   * Derives a cryptographic key from a password using PBKDF2
   */
  const deriveKey = async (password: string, salt: Uint8Array): Promise<CryptoKey> => {
    const encoder = new TextEncoder()
    const passwordKey = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
      "deriveBits",
      "deriveKey",
    ])

    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt,
        iterations: 100000,
        hash: "SHA-256",
      },
      passwordKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    )
  }

  /**
   * Encrypts a file using AES-GCM
   * Returns a Blob with format: [salt][iv][ciphertext]
   */
  const encryptFile = async (file: File, password: string): Promise<Blob> => {
    try {
      // Generate random salt and IV
      const salt = crypto.getRandomValues(new Uint8Array(16))
      const iv = crypto.getRandomValues(new Uint8Array(12))

      // Derive key from password
      const key = await deriveKey(password, salt)

      // Read file as ArrayBuffer
      const fileBuffer = await file.arrayBuffer()

      // Encrypt the file
      const encryptedData = await crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv,
        },
        key,
        fileBuffer,
      )

      // Combine salt + iv + encrypted data
      const resultBuffer = new Uint8Array(salt.length + iv.length + encryptedData.byteLength)
      resultBuffer.set(salt, 0)
      resultBuffer.set(iv, salt.length)
      resultBuffer.set(new Uint8Array(encryptedData), salt.length + iv.length)

      return new Blob([resultBuffer], { type: "application/octet-stream" })
    } catch (error) {
      console.error("[securefile] Encryption error:", error)
      throw new Error("Failed to encrypt file")
    }
  }

  /**
   * Decrypts a file using AES-GCM
   * Expects input format: [salt][iv][ciphertext]
   */
  const decryptFile = async (file: File, password: string): Promise<Blob> => {
    try {
      // Read encrypted file
      const fileBuffer = await file.arrayBuffer()
      const data = new Uint8Array(fileBuffer)

      // Extract salt, iv, and encrypted data
      const salt = data.slice(0, 16)
      const iv = data.slice(16, 28)
      const encryptedData = data.slice(28)

      // Derive key from password
      const key = await deriveKey(password, salt)

      // Decrypt the data
      const decryptedData = await crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv,
        },
        key,
        encryptedData,
      )

      return new Blob([decryptedData])
    } catch (error) {
      console.error("[securefile] Decryption error:", error)
      throw new Error("Failed to decrypt file. Wrong password or corrupted file.")
    }
  }

  return {
    encryptFile,
    decryptFile,
  }
}
