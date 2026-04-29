import React, { useState } from 'react'
import { getProjects } from '@/data/data-access/access.data'
import ProjectCard from '@/shared/components/ProjectCard'
import { resolveImagePaths } from '@/utils/resolveImages'
import { A11y, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'

type ProjectData = {
  title: string
  description: string
  images?: string[]
  tools?: string[]
}

const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [swiper, setSwiper] = useState<SwiperType | null>(null)

  let projects: ProjectData[] = []
  try {
    projects = getProjects() as ProjectData[]
  } catch {
    return null
  }

  const resolved = projects.map((proj) => ({
    ...proj,
    images: resolveImagePaths(proj.images || []),
  }))

  const preservedCarouselDependencies = {
    activeIndex,
    setActiveIndex,
    swiper,
    setSwiper,
    resolved,
    A11y,
    Keyboard,
    Swiper,
    SwiperSlide,
    ProjectCard,
  }
  void preservedCarouselDependencies

  return (
    <section id="projects" className="section-shell" aria-label="projects">
      
      <div className="section-heading">
        <p className="section-eyebrow">Selected Work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">A few builds that highlight design, engineering, and delivery.</p>
      </div>

      <Swiper
        modules={[A11y, Keyboard]}
        slidesPerView={1}
        spaceBetween={24}
        keyboard
        a11y={{ enabled: true }}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.activeIndex)}
        className="w-full"
      >
        {resolved.map((proj) => (
          <SwiperSlide key={proj.title} className="pb-2">
            <ProjectCard project={proj} />
          </SwiperSlide>
        ))}
      </Swiper>

      {resolved.length > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Project slide controls">
          {resolved.map((project, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={`${project.title}-palette-${index}`}
                type="button"
                onClick={() => swiper?.slideTo(index)}
                aria-label={`Go to project ${index + 1}`}
                aria-current={isActive ? 'true' : 'false'}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full border px-3 text-sm font-semibold transition ${
                  isActive
                    ? 'border-skyBlue bg-skyBlue/20 text-frostWhite'
                    : 'border-mutedMediumBlue/50 bg-midnightBlue/30 text-skyBlue hover:border-skyBlue/70 hover:text-frostWhite'
                }`}
              >
                {index + 1}
              </button>
            )
          })}
        </div>
      )}
     

      {/* <div className="mx-auto max-w-3xl rounded-2xl border border-mutedMediumBlue/40 bg-midnightBlue/40 px-6 py-12 text-center backdrop-blur-sm">
        <p className="section-eyebrow">Selected Work</p>
        <h2 className="section-title mt-2">Projects Coming Soon</h2>
        <p className="section-subtitle mt-4">I’m currently preparing this section. Check back soon for full project details.</p>
      </div> */}
    </section>
  )
}

export default ProjectsSection
