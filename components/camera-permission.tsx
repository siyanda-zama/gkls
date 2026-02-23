"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, AlertCircle } from "lucide-react"

interface CameraPermissionProps {
  onPermissionGranted: (stream: MediaStream) => void
  onPermissionDenied: () => void
  title?: string
  description?: string
}

export function CameraPermission({
  onPermissionGranted,
  onPermissionDenied,
  title = "Camera Access Required",
  description = "This AR feature requires camera access to function properly.",
}: CameraPermissionProps) {
  const [permissionState, setPermissionState] = useState<"idle" | "requesting" | "granted" | "denied">("idle")
  const [stream, setStream] = useState<MediaStream | null>(null)

  const requestCameraPermission = async () => {
    setPermissionState("requesting")

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment", // Use back camera for AR
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      setStream(mediaStream)
      setPermissionState("granted")
      onPermissionGranted(mediaStream)
    } catch (error) {
      console.error("Camera permission denied:", error)
      setPermissionState("denied")
      onPermissionDenied()
    }
  }

  useEffect(() => {
    return () => {
      // Cleanup stream when component unmounts
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  if (permissionState === "granted") {
    return null // Camera is active, don't show permission UI
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 p-3 rounded-full bg-primary/20">
          {permissionState === "denied" ? (
            <AlertCircle className="w-8 h-8 text-destructive" />
          ) : (
            <Camera className="w-8 h-8 text-primary" />
          )}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        {permissionState === "denied" && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-destructive">
              Camera access was denied. Please enable camera permissions in your browser settings and try again.
            </p>
          </div>
        )}

        <Button onClick={requestCameraPermission} disabled={permissionState === "requesting"} className="w-full">
          {permissionState === "requesting" ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              Requesting Access...
            </>
          ) : permissionState === "denied" ? (
            "Try Again"
          ) : (
            <>
              <Camera className="w-4 h-4 mr-2" />
              Enable Camera
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
