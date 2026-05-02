"use client"

import Image from "next/image"

interface ProjectsTeamBannerProps {
  alt: string
  lineText: string
}

export function ProjectsTeamBanner({ alt, lineText }: ProjectsTeamBannerProps) {
  return (
    <div
      aria-label={lineText}
      className="group relative block w-full overflow-hidden rounded-[2rem] border border-[#d8d3b0] bg-white text-left shadow-[0_28px_80px_-50px_rgba(15,23,42,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative h-[250px] sm:h-[320px] lg:h-[360px]">
        <Image
          src="/images/team-projects-photo.webp"
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 1280px"
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/65 via-black/24 to-transparent sm:h-36" />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-7 sm:pb-7 lg:px-8 lg:pb-8">
          <div className="mb-4 space-y-2">
            <div className="projects-team-banner-line" />
            <div className="projects-team-banner-line projects-team-banner-line-reverse w-[72%]" />
          </div>
          <p className="max-w-4xl text-base font-semibold leading-relaxed text-white sm:text-lg lg:text-[1.4rem]">
            {lineText}
          </p>
        </div>
      </div>
    </div>
  )
}
