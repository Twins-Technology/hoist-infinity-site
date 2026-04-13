"use client"

import { useState } from "react"
import Image from "next/image"

interface ProjectsTeamBannerProps {
  alt: string
  lineText: string
}

export function ProjectsTeamBanner({ alt, lineText }: ProjectsTeamBannerProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  const isActive = isHovered || isPinned

  return (
    <button
      type="button"
      aria-label={lineText}
      aria-pressed={isPinned}
      onClick={() => setIsPinned((current) => !current)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onBlur={() => setIsHovered(false)}
      className="group relative block w-full overflow-hidden rounded-[2rem] border border-[#d8d3b0] bg-white text-left shadow-[0_28px_80px_-50px_rgba(15,23,42,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative h-[250px] sm:h-[320px] lg:h-[360px]">
        <Image
          src="/images/team-projects-photo.webp"
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 1280px"
          className={`object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isActive ? "scale-[1.03]" : "scale-100"
          }`}
        />

        <div
          className={`absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/16 to-transparent transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-36 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute inset-x-0 bottom-0 px-5 pb-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:pb-7 lg:px-8 lg:pb-8 ${
            isActive ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div
            className={`mb-4 h-[2px] bg-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive ? "w-28 sm:w-36" : "w-14"
            }`}
          />
          <p className="max-w-4xl text-base font-semibold leading-relaxed text-white sm:text-lg lg:text-[1.4rem]">
            {lineText}
          </p>
        </div>
      </div>
    </button>
  )
}
