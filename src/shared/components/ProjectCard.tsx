import React from 'react'

type Project = {
  title: string
  description: string
  images?: string[]
  tools?: string[]
}

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const previewImages = (project.images || []).slice(1, 4)

  return (
    <article className="w-full overflow-hidden rounded-2xl border border-mutedMediumBlue/45 bg-midnightBlue/35 p-5 shadow-[0_12px_30px_rgba(7,20,31,0.45)] md:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold text-frostWhite">{project.title}</h3>
            <p className="text-sm leading-7 text-skyBlue/90 md:text-base">{project.description}</p>
          </div>

          {project.tools && project.tools.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-mutedMediumBlue/40 bg-midnightBlue/60 px-3 py-1 text-xs font-medium tracking-wide text-frostWhite/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          <div className="text-xs uppercase tracking-[0.2em] text-skyBlue/75">Project Showcase</div>
        </div>

        {project.images && project.images.length > 0 && (
          <div className="grid gap-2">
            <img
              src={project.images[0]}
              alt={`${project.title} primary`}
              className="h-56 w-full rounded-xl border border-mutedMediumBlue/40 object-cover md:h-64"
            />

            {previewImages.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {previewImages.map((src, index) => (
                  <img
                    key={`${project.title}-${index}`}
                    src={src}
                    alt={`${project.title} preview ${index + 1}`}
                    className="h-20 w-full rounded-md border border-mutedMediumBlue/30 object-cover"
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
