"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { QrCode, X, CheckCircle2 } from "lucide-react"

interface QRScannerProps {
  onScan: (data: string) => void
  onClose: () => void
  title?: string
  description?: string
}

export function QRScanner({ onScan, onClose, title = "Scan QR Code", description }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [error, setError] = useState<string>("")
  const [scanned, setScanned] = useState(false)
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    startCamera()
    return () => {
      stopCamera()
    }
  }, [])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      })

      setStream(mediaStream)

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        videoRef.current.play()

        // Start scanning for QR codes
        scanIntervalRef.current = setInterval(scanQRCode, 500)
      }
    } catch (err) {
      console.error("Camera access error:", err)
      setError("Unable to access camera. Please check permissions.")
    }
  }

  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
    }

    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current || scanned) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")

    if (!context || video.readyState !== video.HAVE_ENOUGH_DATA) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    try {
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
      const qrCode = detectQRCode(imageData)

      if (qrCode) {
        setScanned(true)
        onScan(qrCode)
        stopCamera()
      }
    } catch (err) {
      console.error("QR code detection error:", err)
    }
  }

  // Simple QR code detection (placeholder - in production, use a library like jsQR)
  const detectQRCode = (imageData: ImageData): string | null => {
    // This is a placeholder. In a real implementation, use a library like jsQR
    // For now, we'll simulate QR detection for demo purposes

    // Check if we're using the Web Barcode Detection API (if available)
    if ("BarcodeDetector" in window) {
      // Note: This needs to be called asynchronously in real implementation
      // For now, return null to trigger manual input fallback
      return null
    }

    return null
  }

  const handleManualInput = () => {
    const input = prompt("Enter QR code data manually:")
    if (input) {
      onScan(input)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card/95 backdrop-blur-sm border-primary/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-primary" />
              <CardTitle>{title}</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {scanned && (
            <Alert className="bg-chart-3/20 border-chart-3/50">
              <CheckCircle2 className="h-4 w-4 text-chart-3" />
              <AlertDescription className="text-chart-3">QR Code scanned successfully!</AlertDescription>
            </Alert>
          )}

          <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />

            {/* Scanning overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 border-2 border-primary rounded-lg relative">
                {/* Corner markers */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />

                {/* Scanning line animation */}
                {!scanned && (
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-center text-muted-foreground">
              Position the QR code within the frame
            </p>

            <Button variant="outline" onClick={handleManualInput} className="w-full">
              Enter Code Manually
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
