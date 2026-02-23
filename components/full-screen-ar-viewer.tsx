"use client"

import { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"
import { useARCamera } from "@/hooks/use-ar-camera"

interface FullScreenARViewerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  statusText?: string
  children: ReactNode
  onCameraReady?: (stream: MediaStream) => void
}

export function FullScreenARViewer({
  isOpen,
  onClose,
  title,
  statusText = "Scanning...",
  children,
  onCameraReady,
}: FullScreenARViewerProps) {
  const {
    stream,
    isActive,
    isRequesting,
    permissionDenied,
    error,
    videoRef,
    requestCamera,
    stopCamera,
  } = useARCamera({
    onPermissionGranted: onCameraReady,
  })

  // Auto-request camera when opened
  if (isOpen && !isActive && !isRequesting && !permissionDenied) {
    requestCamera()
  }

  if (!isOpen) return null

  const handleClose = () => {
    stopCamera()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Full-screen camera feed */}
      <div className="relative w-full h-full">
        {isActive && stream ? (
          <>
            {/* Live camera video */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* AR overlay content */}
            <div className="absolute inset-0 flex items-center justify-center">
              {children}
            </div>

            {/* Top status bar */}
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <Badge variant="secondary" className="bg-primary/80 text-primary-foreground w-fit">
                    {title}
                  </Badge>
                  <Badge variant="outline" className="bg-black/50 text-white border-white/30 w-fit">
                    {statusText}
                  </Badge>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleClose}
                  className="bg-black/50 text-white hover:bg-black/70"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </>
        ) : isRequesting ? (
          <div className="flex items-center justify-center w-full h-full bg-black">
            <div className="text-center text-white">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-lg">Requesting camera access...</p>
              <p className="text-sm text-white/70 mt-2">Please allow camera permissions</p>
            </div>
          </div>
        ) : permissionDenied ? (
          <div className="flex items-center justify-center w-full h-full bg-black">
            <div className="text-center text-white p-6">
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-xl font-semibold mb-2">Camera Access Denied</h3>
              <p className="text-white/70 mb-4">
                This AR feature requires camera access. Please enable camera permissions in your browser settings.
              </p>
              <Button onClick={handleClose} variant="outline" className="text-white border-white/30">
                Close
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-black">
            <div className="text-center text-white">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-lg">Initializing AR camera...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
