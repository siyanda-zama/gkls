"use client"

import { useState, useEffect, useRef, useCallback } from "react"

interface ARCameraOptions {
  facingMode?: "user" | "environment"
  onPermissionGranted?: (stream: MediaStream) => void
  onPermissionDenied?: () => void
}

interface ARCameraState {
  stream: MediaStream | null
  isActive: boolean
  isRequesting: boolean
  permissionDenied: boolean
  error: string | null
  supportsWebXR: boolean
  supportsARQuickLook: boolean
  isDesktop: boolean
}

export function useARCamera(options: ARCameraOptions = {}) {
  const { facingMode = "environment", onPermissionGranted, onPermissionDenied } = options

  const [state, setState] = useState<ARCameraState>({
    stream: null,
    isActive: false,
    isRequesting: false,
    permissionDenied: false,
    error: null,
    supportsWebXR: false,
    supportsARQuickLook: false,
    isDesktop: false,
  })

  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const checkCapabilities = async () => {
      // Check for WebXR support (Android Chrome)
      const supportsWebXR = "xr" in navigator && "isSessionSupported" in (navigator as any).xr

      // Check for AR Quick Look support (iOS Safari)
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      const supportsARQuickLook = isIOS && "relList" in document.createElement("a")

      // Check if desktop
      const isDesktop = !/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

      setState((prev) => ({
        ...prev,
        supportsWebXR,
        supportsARQuickLook,
        isDesktop,
      }))

      console.log("[v0] AR Capabilities:", { supportsWebXR, supportsARQuickLook, isDesktop })
    }

    checkCapabilities()
  }, [])

  const requestCamera = useCallback(async () => {
    setState((prev) => ({ ...prev, isRequesting: true, error: null }))

    try {
      // Request camera with back-facing mode for AR
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      })

      console.log("[v0] Camera access granted:", mediaStream.getVideoTracks()[0].getSettings())

      setState((prev) => ({
        ...prev,
        stream: mediaStream,
        isActive: true,
        isRequesting: false,
        permissionDenied: false,
      }))

      onPermissionGranted?.(mediaStream)
    } catch (error) {
      console.error("[v0] Camera access denied:", error)

      setState((prev) => ({
        ...prev,
        isRequesting: false,
        permissionDenied: true,
        error: error instanceof Error ? error.message : "Camera access denied",
      }))

      onPermissionDenied?.()
    }
  }, [facingMode, onPermissionGranted, onPermissionDenied])

  // Attach stream to video element when stream changes
  useEffect(() => {
    if (videoRef.current && state.stream) {
      videoRef.current.srcObject = state.stream
      videoRef.current.play().catch((err) => {
        console.error("[v0] Video play failed:", err)
      })
    }
  }, [state.stream])

  const stopCamera = useCallback(() => {
    if (state.stream) {
      state.stream.getTracks().forEach((track) => {
        track.stop()
        console.log("[v0] Stopped camera track:", track.label)
      })
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setState((prev) => ({
      ...prev,
      stream: null,
      isActive: false,
    }))
  }, [state.stream])

  useEffect(() => {
    return () => {
      if (state.stream) {
        state.stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [state.stream])

  const initWebXRSession = useCallback(async () => {
    if (!state.supportsWebXR) {
      console.warn("[v0] WebXR not supported on this device")
      return null
    }

    try {
      const xr = (navigator as any).xr
      const isSupported = await xr.isSessionSupported("immersive-ar")

      if (isSupported) {
        const session = await xr.requestSession("immersive-ar", {
          requiredFeatures: ["hit-test", "dom-overlay"],
          domOverlay: { root: document.body },
        })

        console.log("[v0] WebXR session initialized:", session)
        return session
      }
    } catch (error) {
      console.error("[v0] WebXR session failed:", error)
    }

    return null
  }, [state.supportsWebXR])

  return {
    ...state,
    videoRef,
    requestCamera,
    stopCamera,
    initWebXRSession,
  }
}
