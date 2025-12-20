"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import EncryptPanel from "@/components/encrypt-panel"
import DecryptPanel from "@/components/decrypt-panel"
import { Shield, Lock, Unlock } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("encrypt")

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-3 text-balance">Secure File Encryption</h1>
          <p className="text-muted-foreground text-lg text-balance">
            Encrypt and decrypt files locally in your browser. Your files never leave your device.
          </p>
        </div>

        {/* Main Content */}
        <Card className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="encrypt" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Encrypt
              </TabsTrigger>
              <TabsTrigger value="decrypt" className="flex items-center gap-2">
                <Unlock className="w-4 h-4" />
                Decrypt
              </TabsTrigger>
            </TabsList>

            <TabsContent value="encrypt">
              <EncryptPanel />
            </TabsContent>

            <TabsContent value="decrypt">
              <DecryptPanel />
            </TabsContent>
          </Tabs>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            🔒 All encryption happens in your browser using WebCrypto API (AES-GCM)
          </p>
        </div>
      </div>
    </main>
  )
}
