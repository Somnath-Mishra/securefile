"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import EncryptPanel from "@/components/encrypt-panel"
import DecryptPanel from "@/components/decrypt-panel"
import { Shield, Lock, Unlock,MessageSquare } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("encrypt")
  const googleFormUrl="https://docs.google.com/forms/d/e/1FAIpQLSfngbGN6FnyVvwULANIX_g22TQQ0lJC60ovEGWeWksUaGHh0g/viewform?usp=header"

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
        <div className="mt-8 text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            🔒 All encryption happens in your browser
          </p>
          {/* Feedback Button */}
          <a
            href={googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 
             border border-muted-foreground/30 
             text-muted-foreground 
             rounded-md 
             hover:bg-muted 
             hover:text-foreground 
             transition"
            >
            <MessageSquare className="w-4 h-4" />
              Give Feedback
          </a>
        </div>
      </div>
    </main>
  )
}
