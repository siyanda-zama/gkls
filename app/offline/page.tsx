"use client"

import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { WifiOff, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <div className="inline-block p-4 rounded-full bg-primary/20 mb-6 ar-glow">
            <Image
              src="/gkls-logo.png"
              alt="GKLS Logo"
              width={64}
              height={64}
              className="w-16 h-16"
            />
          </div>
          <h1 className="text-4xl font-bold mb-2">GKLS</h1>
          <p className="text-muted-foreground">AR Conference Companion</p>
        </div>

        <Card className="border-primary/30">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <WifiOff className="w-12 h-12 text-muted-foreground" />
            </div>
            <CardTitle>You're Offline</CardTitle>
            <CardDescription>
              No internet connection detected. Some features may be limited.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertDescription>
                Don't worry! Many features still work offline thanks to PWA technology:
                <ul className="mt-2 space-y-1 list-disc list-inside text-sm">
                  <li>View cached session schedule</li>
                  <li>Access saved networking connections</li>
                  <li>Review AR experiences data</li>
                  <li>Your achievements and tokens</li>
                </ul>
              </AlertDescription>
            </Alert>

            <div className="flex flex-col gap-2">
              <Button
                onClick={() => window.location.reload()}
                className="w-full ar-glow"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>

              <Button
                variant="outline"
                onClick={() => window.history.back()}
                className="w-full"
              >
                Go Back
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>Your data will automatically sync when you're back online.</p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Powered by FCA
          </p>
        </div>
      </div>
    </div>
  )
}
