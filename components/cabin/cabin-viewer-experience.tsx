/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Maximize2,
  Minimize2,
  Minus,
  Move3D,
  Plus,
  RefreshCcw,
  RotateCcw,
  Settings2,
  SlidersHorizontal,
} from "lucide-react"
import type { Locale } from "@/lib/i18n"
import type { CabinViewerModel, CabinViewerSettings, LocalizedText } from "@/lib/data/cabin-viewer-schema"
import { ModelViewerElement } from "@/components/cabin/model-viewer-element"

interface CabinViewerExperienceProps {
  locale: Locale
  dict: Record<string, any>
  settings: CabinViewerSettings
  canManage?: boolean
}

function pickText(locale: Locale, value: LocalizedText) {
  return locale === "ar" ? value.ar : value.en
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function supportsWebGL() {
  if (typeof window === "undefined") {
    return true
  }

  try {
    const canvas = document.createElement("canvas")
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")

    return Boolean(context)
  } catch {
    return false
  }
}

export function CabinViewerExperience({
  locale,
  dict,
  settings,
  canManage = false,
}: CabinViewerExperienceProps) {
  const shellRef = useRef<HTMLDivElement | null>(null)
  const viewerRef = useRef<HTMLElement | null>(null)
  const availableModels = useMemo(
    () => settings.models.filter((model) => model.src.trim().length > 0),
    [settings.models]
  )
  const [selectedId, setSelectedId] = useState(settings.defaultModelId || availableModels[0]?.id || "")
  const [autoRotate, setAutoRotate] = useState(settings.autoRotate)
  const [cameraControlsEnabled, setCameraControlsEnabled] = useState(settings.cameraControls)
  const [exposure, setExposure] = useState(settings.exposure)
  const [shadowIntensity, setShadowIntensity] = useState(settings.shadowIntensity)
  const [fieldOfView, setFieldOfView] = useState(45)
  const [modelScale, setModelScale] = useState(1)
  const [cameraOrbit, setCameraOrbit] = useState("0deg 75deg auto")
  const [arEnabled, setArEnabled] = useState(true)
  const [autoPlay, setAutoPlay] = useState(true)
  const [isConfigOpen, setIsConfigOpen] = useState(false)
  const [loadedIds, setLoadedIds] = useState<string[]>([])
  const [failedIds, setFailedIds] = useState<string[]>([])
  const [viewerError, setViewerError] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [webglSupported, setWebglSupported] = useState(true)

  const ArrowBack = locale === "ar" ? ArrowRight : ArrowLeft
  const ArrowPrevious = locale === "ar" ? ArrowRight : ArrowLeft
  const ArrowNext = locale === "ar" ? ArrowLeft : ArrowRight
  const panelSideClass = locale === "ar" ? "left-4 sm:left-6" : "right-4 sm:right-6"
  const panelClosedClass = locale === "ar" ? "-translate-x-[108%]" : "translate-x-[108%]"

  const ui = locale === "ar"
    ? {
        configTitle: "إعدادات العارض",
        configSubtitle: "لوحة تحكم شفافة بدون إخفاء المشهد",
        openConfig: "فتح الإعدادات",
        closeConfig: "إغلاق الإعدادات",
        modelLibrary: "مكتبة النماذج",
        viewerOptions: "خيارات العرض ثلاثي الأبعاد",
        cameraPresets: "زوايا الكاميرا",
        frontView: "أمامي",
        leftView: "يسار",
        rightView: "يمين",
        topView: "علوي",
        resetView: "إعادة تعيين",
        zoomIn: "تكبير",
        zoomOut: "تصغير",
        cameraControls: "تمكين تحكم الكاميرا",
        autoPlay: "تشغيل الحركات تلقائيًا",
        arSupport: "دعم AR",
        exposure: "الإضاءة",
        shadows: "الظلال",
        scale: "حجم النموذج",
        fov: "زاوية الرؤية",
        navHint: "اسحب للتدوير واستخدم عجلة الماوس للتكبير",
      }
    : {
        configTitle: "Viewer Config",
        configSubtitle: "Transparent side controls without blocking the scene",
        openConfig: "Open Config",
        closeConfig: "Close Config",
        modelLibrary: "Model Library",
        viewerOptions: "3D Viewer Options",
        cameraPresets: "Camera Presets",
        frontView: "Front",
        leftView: "Left",
        rightView: "Right",
        topView: "Top",
        resetView: "Reset View",
        zoomIn: "Zoom In",
        zoomOut: "Zoom Out",
        cameraControls: "Enable Camera Controls",
        autoPlay: "Auto Play Animations",
        arSupport: "AR Support",
        exposure: "Exposure",
        shadows: "Shadows",
        scale: "Model Scale",
        fov: "Field of View",
        navHint: "Drag to orbit and use mouse wheel to zoom",
      }

  useEffect(() => {
    if (!availableModels.length) {
      setSelectedId("")
      return
    }

    if (availableModels.some((model) => model.id === selectedId)) {
      return
    }

    setSelectedId(settings.defaultModelId || availableModels[0].id)
  }, [availableModels, selectedId, settings.defaultModelId])

  useEffect(() => {
    setAutoRotate(settings.autoRotate)
    setCameraControlsEnabled(settings.cameraControls)
    setExposure(settings.exposure)
    setShadowIntensity(settings.shadowIntensity)
  }, [settings.autoRotate, settings.cameraControls, settings.exposure, settings.shadowIntensity])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  useEffect(() => {
    setWebglSupported(supportsWebGL())
  }, [])

  const activeModel = availableModels.find((model) => model.id === selectedId) ?? availableModels[0] ?? null
  const loadedCount = loadedIds.length
  const totalModels = availableModels.length
  const primaryText = activeModel ? pickText(locale, activeModel.title) : pickText(locale, settings.emptyTitle)
  const secondaryText = activeModel
    ? pickText(locale, activeModel.description)
    : pickText(locale, settings.emptySubtitle)
  const accent = activeModel?.accent || "#B5B835"
  const activeIndex = activeModel ? availableModels.findIndex((model) => model.id === activeModel.id) : -1
  const sceneHint = webglSupported ? ui.navHint : dict.cabinViewer.webglUnavailable

  useEffect(() => {
    if (!availableModels.length) {
      return
    }

    const firstHealthy = availableModels.find((model) => !failedIds.includes(model.id))
    if (!firstHealthy) {
      return
    }

    if (!activeModel || failedIds.includes(activeModel.id)) {
      setSelectedId(firstHealthy.id)
    }
  }, [activeModel, availableModels, failedIds])

  useEffect(() => {
    const element = viewerRef.current
    if (!element || !activeModel) return

    const handleLoad = () => {
      setViewerError(false)
      setLoadedIds((current) => (current.includes(activeModel.id) ? current : [...current, activeModel.id]))
    }

    const handleError = () => {
      setViewerError(true)
      setFailedIds((current) => (current.includes(activeModel.id) ? current : [...current, activeModel.id]))
    }

    element.addEventListener("load", handleLoad)
    element.addEventListener("error", handleError)

    return () => {
      element.removeEventListener("load", handleLoad)
      element.removeEventListener("error", handleError)
    }
  }, [activeModel])

  function cycleModel(step: -1 | 1) {
    if (!availableModels.length) return
    const nextIndex = activeIndex < 0
      ? 0
      : (activeIndex + step + availableModels.length) % availableModels.length
    setSelectedId(availableModels[nextIndex].id)
    setViewerError(false)
  }

  function setCameraPreset(preset: "front" | "left" | "right" | "top") {
    if (preset === "front") setCameraOrbit("0deg 75deg auto")
    if (preset === "left") setCameraOrbit("-90deg 75deg auto")
    if (preset === "right") setCameraOrbit("90deg 75deg auto")
    if (preset === "top") setCameraOrbit("0deg 12deg auto")
  }

  function resetViewerView() {
    setCameraOrbit("0deg 75deg auto")
    setFieldOfView(45)
    setModelScale(1)
    const viewer = viewerRef.current as any
    viewer?.dismissPoster?.()
    viewer?.resetTurntableRotation?.()
  }

  function zoomIn() {
    setFieldOfView((current) => clamp(current - 4, 22, 75))
  }

  function zoomOut() {
    setFieldOfView((current) => clamp(current + 4, 22, 75))
  }

  async function toggleFullscreen() {
    if (typeof document === "undefined") return

    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }

    await shellRef.current?.requestFullscreen()
  }

  return (
    <div
      ref={shellRef}
      className="fixed inset-0 z-[80] overflow-hidden bg-[#f4f1e6] text-[#1f211d]"
      style={{ "--cabin-accent": accent } as CSSProperties}
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 15% 18%, rgba(181,184,53,0.24), transparent 30%), radial-gradient(circle at 82% 16%, rgba(28,26,23,0.14), transparent 28%), linear-gradient(135deg, #f7f5ed 0%, #eef1de 48%, #e4e8d3 100%)",
          }}
        />
        <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(28,26,23,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(28,26,23,0.06)_1px,transparent_1px)] [background-size:58px_58px]" />
      </div>

      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[#1c1a17]/10 bg-[#fcfbf6]/74 px-4 py-4 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={`/${locale}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1c1a17]/12 bg-white/82 px-4 text-sm font-semibold text-[#1c1a17] shadow-sm transition-colors hover:bg-white"
          >
            <ArrowBack className="h-4 w-4" />
            {dict.cabinViewer.backToSite}
          </Link>
          {canManage ? (
            <Link
              href="/admin/cabin-viewer"
              className="hidden h-11 items-center gap-2 rounded-full border border-[#b7c040]/32 bg-[#f4f6e7]/90 px-4 text-sm font-semibold text-[#1c1a17] transition-colors hover:bg-[#eaf0cf] sm:inline-flex"
            >
              <Settings2 className="h-4 w-4" />
              {dict.cabinViewer.manageViewer}
            </Link>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => cycleModel(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1c1a17]/12 bg-white/82 text-[#1c1a17] shadow-sm transition-colors hover:bg-white"
            aria-label="Previous model"
          >
            <ArrowPrevious className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => cycleModel(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1c1a17]/12 bg-white/82 text-[#1c1a17] shadow-sm transition-colors hover:bg-white"
            aria-label="Next model"
          >
            <ArrowNext className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((current) => !current)}
            disabled={!webglSupported}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1c1a17]/12 bg-white/82 px-4 text-sm font-semibold text-[#1c1a17] shadow-sm transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-55"
          >
            <RefreshCcw className={`h-4 w-4 ${autoRotate ? "text-[var(--cabin-accent)]" : ""}`} />
            {autoRotate ? dict.cabinViewer.pauseRotation : dict.cabinViewer.startRotation}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1c1a17]/12 bg-white/82 px-4 text-sm font-semibold text-[#1c1a17] shadow-sm transition-colors hover:bg-white"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            {isFullscreen ? dict.cabinViewer.exitFullscreen : dict.cabinViewer.enterFullscreen}
          </button>
          <button
            type="button"
            onClick={() => setIsConfigOpen((current) => !current)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1c1a17]/12 bg-white/82 px-4 text-sm font-semibold text-[#1c1a17] shadow-sm transition-colors hover:bg-white"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {isConfigOpen ? ui.closeConfig : ui.openConfig}
          </button>
        </div>
      </div>

      {availableModels.length === 0 ? (
        <div className="relative z-10 flex h-[calc(100%-76px)] items-center justify-center px-6">
          <div className="max-w-3xl rounded-[2rem] border border-[#1c1a17]/10 bg-[#fffdfa]/92 p-8 text-center shadow-[0_44px_90px_-55px_rgba(28,26,23,0.45)] backdrop-blur">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-[#b7c040]/20"
              style={{ backgroundColor: `${accent}22`, color: accent }}
            >
              <Box className="h-7 w-7" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-[#808184]">
              {pickText(locale, settings.eyebrow)}
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-[#1c1a17] sm:text-5xl">
              {pickText(locale, settings.emptyTitle)}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#595959] sm:text-lg">
              {pickText(locale, settings.emptySubtitle)}
            </p>
            {canManage ? (
              <div className="mt-8">
                <Link
                  href="/admin/cabin-viewer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#1c1a17] shadow-sm"
                  style={{ backgroundColor: accent, boxShadow: `0 18px 42px -28px ${accent}` }}
                >
                  <Settings2 className="h-4 w-4" />
                  {dict.cabinViewer.openAdminManager}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="relative h-[calc(100%-76px)] w-full">
          {activeModel ? (
            webglSupported ? (
              <ModelViewerElement
                key={activeModel.id}
                ref={viewerRef}
                src={activeModel.src}
                poster={activeModel.poster || undefined}
                alt={pickText(locale, activeModel.title)}
                exposure={exposure}
                shadowIntensity={shadowIntensity}
                cameraControls={cameraControlsEnabled}
                autoRotate={autoRotate}
                autoPlay={autoPlay}
                ar={arEnabled}
                arModes="webxr scene-viewer quick-look"
                interactionPrompt="none"
                cameraOrbit={cameraOrbit}
                fieldOfView={`${fieldOfView}deg`}
                minCameraOrbit="auto 5deg 0.7m"
                maxCameraOrbit="auto 170deg 12m"
                scale={`${modelScale} ${modelScale} ${modelScale}`}
                className="h-full w-full bg-transparent"
              />
            ) : activeModel.poster ? (
              <div className="relative h-full w-full overflow-hidden bg-[#f2efe3]">
                <img
                  src={activeModel.poster}
                  alt={pickText(locale, activeModel.title)}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,26,23,0.08)_0%,rgba(28,26,23,0.28)_100%)]" />
                <div className="absolute inset-x-4 bottom-20 max-w-xl rounded-[1.6rem] border border-white/25 bg-[rgba(255,253,250,0.72)] px-5 py-4 text-[#1c1a17] shadow-[0_18px_42px_-26px_rgba(0,0,0,0.35)] backdrop-blur sm:bottom-24 sm:left-6 sm:right-auto">
                  <h2 className="text-xl font-black tracking-tight">{primaryText}</h2>
                  <p className="mt-2 text-sm leading-7 text-[#4f5256]">{secondaryText}</p>
                  <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/92 px-4 py-3 text-sm leading-7 text-amber-900">
                    {dict.cabinViewer.webglUnavailable}
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative h-full w-full overflow-hidden bg-[#f2efe3]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 18% 22%, rgba(181,184,53,0.22), transparent 28%), radial-gradient(circle at 84% 18%, rgba(28,26,23,0.12), transparent 24%), linear-gradient(135deg, #f7f5ed 0%, #eef1de 48%, #e4e8d3 100%)",
                  }}
                />
                <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(28,26,23,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(28,26,23,0.06)_1px,transparent_1px)] [background-size:58px_58px]" />
                <div className="absolute inset-0 grid place-items-center px-6">
                  <div className="max-w-2xl rounded-[2rem] border border-[#1c1a17]/10 bg-[#fffdfa]/92 p-8 text-center shadow-[0_44px_90px_-55px_rgba(28,26,23,0.45)] backdrop-blur">
                    <div
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-[#b7c040]/20"
                      style={{ backgroundColor: `${accent}22`, color: accent }}
                    >
                      <Box className="h-7 w-7" />
                    </div>
                    <h2 className="mt-6 text-3xl font-black tracking-tight text-[#1c1a17] sm:text-4xl">
                      {primaryText}
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-[#595959]">{secondaryText}</p>
                    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/95 px-5 py-4 text-sm leading-7 text-amber-900 shadow-[0_18px_42px_-26px_rgba(0,0,0,0.18)]">
                      {dict.cabinViewer.webglUnavailable}
                    </div>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#666a70]">{dict.cabinViewer.viewerHintBody}</p>
                  </div>
                </div>
              </div>
            )
          ) : null}

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-4 top-4 max-w-[30rem] rounded-[1.4rem] border border-white/25 bg-[rgba(255,253,250,0.66)] px-4 py-3 text-[#1c1a17] shadow-[0_28px_60px_-38px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:left-6 sm:top-6 sm:px-5 sm:py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#7b7d81]">
                {pickText(locale, settings.eyebrow)}
              </p>
              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-[2rem]">{primaryText}</h1>
              <p className="mt-2 text-sm leading-7 text-[#4f5256] sm:text-base">{secondaryText}</p>
            </div>

            <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2 sm:bottom-6 sm:left-6">
              {webglSupported ? (
                <div className="rounded-full border border-white/25 bg-[rgba(255,253,250,0.68)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#4f5256] backdrop-blur">
                  {loadedCount}/{totalModels} {dict.cabinViewer.filesReady}
                </div>
              ) : null}
              <div className="rounded-full border border-white/25 bg-[rgba(255,253,250,0.68)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4f5256] backdrop-blur">
                {sceneHint}
              </div>
            </div>

            {viewerError ? (
              <div className="absolute bottom-4 right-4 max-w-sm rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm text-red-700 shadow-[0_18px_42px_-26px_rgba(0,0,0,0.35)] backdrop-blur sm:bottom-6 sm:right-6">
                {dict.cabinViewer.modelLoadError}
              </div>
            ) : null}
          </div>

          <aside
            className={`absolute ${panelSideClass} top-4 bottom-4 z-30 w-[min(92vw,26rem)] rounded-[1.6rem] border border-white/35 bg-[rgba(255,255,255,0.34)] shadow-[0_36px_80px_-48px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-all duration-300 sm:top-6 sm:bottom-6 ${
              isConfigOpen ? "translate-x-0 opacity-100" : `${panelClosedClass} pointer-events-none opacity-0`
            }`}
          >
            <div className="flex h-full flex-col">
              <div className="border-b border-white/35 px-4 py-4 sm:px-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#74777c]">
                  {ui.configSubtitle}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#1c1a17]">{ui.configTitle}</h2>
              </div>

              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-5">
                <section>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#74777c]">{ui.modelLibrary}</p>
                  <div className="mt-3 space-y-2">
                    {availableModels.map((model) => {
                      const selected = activeModel?.id === model.id
                      const failed = failedIds.includes(model.id)
                      const modelAccent = model.accent || accent

                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(model.id)
                            setViewerError(false)
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                            selected
                              ? "border-[#b7c040]/45 bg-white/88"
                              : "border-white/35 bg-white/55 hover:bg-white/75"
                          }`}
                        >
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#1c1a17]/10 bg-[#f4f1e6]">
                            {model.poster ? (
                              <img src={model.poster} alt={pickText(locale, model.title)} className="h-full w-full object-cover" />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#909297]">
                                <Box className="h-4 w-4" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#1c1a17]">
                              {pickText(locale, model.title)}
                            </p>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#7c7f84]">
                              {failed ? dict.cabinViewer.failedBadge : dict.cabinViewer.readyBadge}
                            </p>
                          </div>
                          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: modelAccent }} />
                        </button>
                      )
                    })}
                  </div>
                </section>

                {webglSupported ? (
                  <>
                    <section>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#74777c]">{ui.viewerOptions}</p>
                      <div className="mt-3 space-y-3 rounded-2xl border border-white/35 bg-white/50 p-3">
                        <button
                          type="button"
                          onClick={() => setCameraControlsEnabled((current) => !current)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/35 bg-white/65 px-3 py-2 text-sm font-semibold text-[#1c1a17]"
                        >
                          <span>{ui.cameraControls}</span>
                          <span className={`h-2.5 w-2.5 rounded-full ${cameraControlsEnabled ? "bg-[#B7C040]" : "bg-[#bfc2c6]"}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setAutoPlay((current) => !current)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/35 bg-white/65 px-3 py-2 text-sm font-semibold text-[#1c1a17]"
                        >
                          <span>{ui.autoPlay}</span>
                          <span className={`h-2.5 w-2.5 rounded-full ${autoPlay ? "bg-[#B7C040]" : "bg-[#bfc2c6]"}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setArEnabled((current) => !current)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/35 bg-white/65 px-3 py-2 text-sm font-semibold text-[#1c1a17]"
                        >
                          <span>{ui.arSupport}</span>
                          <span className={`h-2.5 w-2.5 rounded-full ${arEnabled ? "bg-[#B7C040]" : "bg-[#bfc2c6]"}`} />
                        </button>
                        <div className="rounded-xl border border-white/35 bg-white/65 px-3 py-3">
                          <div className="flex items-center justify-between text-sm font-semibold text-[#1c1a17]">
                            <span>{ui.exposure}</span>
                            <span>{exposure.toFixed(2)}</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="2"
                            step="0.05"
                            value={exposure}
                            onChange={(event) => setExposure(Number(event.target.value))}
                            className="mt-2 w-full accent-[#B7C040]"
                          />
                        </div>
                        <div className="rounded-xl border border-white/35 bg-white/65 px-3 py-3">
                          <div className="flex items-center justify-between text-sm font-semibold text-[#1c1a17]">
                            <span>{ui.shadows}</span>
                            <span>{shadowIntensity.toFixed(2)}</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="2"
                            step="0.05"
                            value={shadowIntensity}
                            onChange={(event) => setShadowIntensity(Number(event.target.value))}
                            className="mt-2 w-full accent-[#B7C040]"
                          />
                        </div>
                        <div className="rounded-xl border border-white/35 bg-white/65 px-3 py-3">
                          <div className="flex items-center justify-between text-sm font-semibold text-[#1c1a17]">
                            <span>{ui.scale}</span>
                            <span>{modelScale.toFixed(2)}x</span>
                          </div>
                          <input
                            type="range"
                            min="0.7"
                            max="1.6"
                            step="0.05"
                            value={modelScale}
                            onChange={(event) => setModelScale(Number(event.target.value))}
                            className="mt-2 w-full accent-[#B7C040]"
                          />
                        </div>
                        <div className="rounded-xl border border-white/35 bg-white/65 px-3 py-3">
                          <div className="flex items-center justify-between text-sm font-semibold text-[#1c1a17]">
                            <span>{ui.fov}</span>
                            <span>{fieldOfView}deg</span>
                          </div>
                          <input
                            type="range"
                            min="22"
                            max="75"
                            step="1"
                            value={fieldOfView}
                            onChange={(event) => setFieldOfView(Number(event.target.value))}
                            className="mt-2 w-full accent-[#B7C040]"
                          />
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={zoomIn}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-2 py-2 text-xs font-semibold text-[#1c1a17]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              {ui.zoomIn}
                            </button>
                            <button
                              type="button"
                              onClick={zoomOut}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-2 py-2 text-xs font-semibold text-[#1c1a17]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                              {ui.zoomOut}
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>

                    <section>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#74777c]">{ui.cameraPresets}</p>
                      <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-white/35 bg-white/50 p-3">
                        <button
                          type="button"
                          onClick={() => setCameraPreset("front")}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-3 py-2 text-xs font-semibold text-[#1c1a17]"
                        >
                          <Move3D className="h-3.5 w-3.5" />
                          {ui.frontView}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCameraPreset("left")}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-3 py-2 text-xs font-semibold text-[#1c1a17]"
                        >
                          <Move3D className="h-3.5 w-3.5" />
                          {ui.leftView}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCameraPreset("right")}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-3 py-2 text-xs font-semibold text-[#1c1a17]"
                        >
                          <Move3D className="h-3.5 w-3.5" />
                          {ui.rightView}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCameraPreset("top")}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/80 px-3 py-2 text-xs font-semibold text-[#1c1a17]"
                        >
                          <Move3D className="h-3.5 w-3.5" />
                          {ui.topView}
                        </button>
                        <button
                          type="button"
                          onClick={resetViewerView}
                          className="col-span-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#b7c040]/45 bg-[#f3f6df] px-3 py-2 text-xs font-semibold text-[#1c1a17]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {ui.resetView}
                        </button>
                      </div>
                    </section>
                  </>
                ) : (
                  <section className="rounded-2xl border border-amber-200 bg-amber-50/92 px-4 py-4 text-sm leading-7 text-amber-950">
                    <p>{dict.cabinViewer.webglUnavailable}</p>
                    <p className="mt-2 text-xs leading-6 text-amber-900/80">{dict.cabinViewer.viewerHintBody}</p>
                  </section>
                )}

                <section className="rounded-2xl border border-white/35 bg-white/50 px-3 py-3 text-xs leading-6 text-[#5a5d61]">
                  <p className="font-semibold text-[#1c1a17]">{dict.cabinViewer.viewerHintTitle}</p>
                  <p className="mt-1">{dict.cabinViewer.viewerHintBody}</p>
                  <a
                    href="https://twins4tech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#7b7e83] transition-colors hover:text-[#1c1a17]"
                  >
                    <span>{dict.footer.poweredBy}</span>
                    <span className="text-[#1c1a17]">Twins Technology</span>
                  </a>
                </section>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
