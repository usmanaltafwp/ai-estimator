"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Settings } from "lucide-react"

interface CRMIntegrationCardProps {
  name: string
  description: string
  icon: string
  integrationKey: string
}

export function CRMIntegrationCard({ name, description, icon, integrationKey }: CRMIntegrationCardProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [apiKey, setApiKey] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleConnect = async () => {
    if (!apiKey.trim()) return

    setIsConnecting(true)
    try {
      const response = await fetch("/api/crm/connect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          integration: integrationKey,
          apiKey: apiKey.trim(),
        }),
      })

      const result = await response.json()

      if (result.success) {
        setIsConnected(true)
        setIsDialogOpen(false)
        setApiKey("")
      } else {
        alert(`Connection failed: ${result.error}`)
      }
    } catch (error) {
      alert("Connection failed. Please try again.")
    } finally {
      setIsConnecting(false)
    }
  }

  const handleDisconnect = async () => {
    try {
      const response = await fetch("/api/crm/disconnect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          integration: integrationKey,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setIsConnected(false)
      } else {
        alert(`Disconnection failed: ${result.error}`)
      }
    } catch (error) {
      alert("Disconnection failed. Please try again.")
    }
  }

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">{icon}</span>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <p className="font-medium">{name}</p>
            {isConnected ? (
              <Badge variant="default" className="flex items-center space-x-1">
                <CheckCircle className="w-3 h-3" />
                <span>Connected</span>
              </Badge>
            ) : (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <XCircle className="w-3 h-3" />
                <span>Not Connected</span>
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {isConnected ? (
          <>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-1" />
              Configure
            </Button>
            <Button variant="outline" size="sm" onClick={handleDisconnect}>
              Disconnect
            </Button>
          </>
        ) : (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">Connect</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Connect to {name}</DialogTitle>
                <DialogDescription>Enter your {name} API key to connect your CRM integration.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="apiKey">API Key</Label>
                  <Input
                    id="apiKey"
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={`Enter your ${name} API key`}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleConnect} disabled={isConnecting || !apiKey.trim()}>
                    {isConnecting ? "Connecting..." : "Connect"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
