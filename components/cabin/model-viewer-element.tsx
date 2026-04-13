"use client"

import { createElement, forwardRef, useEffect, useState, type HTMLAttributes } from "react"

let registrationPromise: Promise<unknown> | null = null

function ensureModelViewerRegistered() {
  if (!registrationPromise) {
    registrationPromise = import("@google/model-viewer/dist/model-viewer.min.js")
  }

  return registrationPromise
}

export interface ModelViewerElementProps extends HTMLAttributes<HTMLElement> {
  alt?: string
  src?: string
  poster?: string
  exposure?: number | string
  shadowIntensity?: number | string
  cameraControls?: boolean
  autoRotate?: boolean
  autoPlay?: boolean
  ar?: boolean
  arModes?: string
  cameraOrbit?: string
  fieldOfView?: string
  minCameraOrbit?: string
  maxCameraOrbit?: string
  scale?: string
  interactionPrompt?: "none" | "auto"
  touchAction?: string
}

export const ModelViewerElement = forwardRef<HTMLElement, ModelViewerElementProps>(
  function ModelViewerElement(
    {
      cameraControls = false,
      autoRotate = false,
      autoPlay = false,
      ar = false,
      arModes,
      cameraOrbit,
      exposure,
      fieldOfView,
      interactionPrompt = "none",
      maxCameraOrbit,
      minCameraOrbit,
      scale,
      shadowIntensity,
      touchAction = "pan-y",
      ...props
    },
    ref
  ) {
    const [isRegistered, setIsRegistered] = useState(
      () => typeof window !== "undefined" && Boolean(window.customElements?.get("model-viewer"))
    )

    useEffect(() => {
      let isMounted = true

      void ensureModelViewerRegistered().then(() => {
        if (isMounted) {
          setIsRegistered(true)
        }
      })

      return () => {
        isMounted = false
      }
    }, [])

    const nextProps: Record<string, unknown> = {
      ...props,
      ref,
      exposure,
      "ar-modes": arModes,
      "camera-orbit": cameraOrbit,
      "field-of-view": fieldOfView,
      "max-camera-orbit": maxCameraOrbit,
      "min-camera-orbit": minCameraOrbit,
      scale,
      poster: props.poster || undefined,
      src: props.src || undefined,
      alt: props.alt || "",
      "interaction-prompt": interactionPrompt,
      "shadow-intensity": shadowIntensity,
      "touch-action": touchAction,
    }

    if (cameraControls) {
      nextProps["camera-controls"] = true
    }

    if (autoRotate) {
      nextProps["auto-rotate"] = true
    }

    if (autoPlay) {
      nextProps["autoplay"] = true
    }

    if (ar) {
      nextProps["ar"] = true
    }

    if (!isRegistered) {
      return createElement("div", {
        className: props.className,
        ref,
        style: props.style,
      })
    }

    return createElement("model-viewer", nextProps)
  }
)
