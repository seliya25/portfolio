import React from 'react'
import { getSkills } from '@/data/data-access/access.data'
import SkillPill from '@/shared/components/SkillPill'
import { resolveImagePaths } from '@/utils/resolveImages'

type SkillsData = {
  languages: string[]
  frameworks: string[]
  tools: string[]
  lnIcons: string[]
  framIcons: string[]
  toolIcons: string[]
}

const SkillsSection: React.FC = () => {
  let skills: SkillsData | null = null
  try {
    skills = getSkills()
  } catch {
    return null
  }

  // map names to icons arrays if present
  const languageIcons = resolveImagePaths(skills.lnIcons || [])
  const frameworkIcons = resolveImagePaths(skills.framIcons || [])
  const toolIcons = resolveImagePaths(skills.toolIcons || [])

  const categories = [
    {
      title: 'Data & Analytics',
      subtitle: 'Core analytical capabilities',
      items: skills.languages,
      icons: languageIcons,
      style: 'border-skyBlue/35 bg-skyBlue/5',
      chipStyle: 'bg-skyBlue/15 text-skyBlue',
    },
    {
      title: 'Tools & Software',
      subtitle: 'Platforms and productivity tools',
      items: skills.frameworks,
      icons: frameworkIcons,
      style: 'border-mutedMediumBlue/40 bg-mutedMediumBlue/8',
      chipStyle: 'bg-mutedMediumBlue/20 text-skyBlue',
    },
    {
      title: 'Soft Skills',
      subtitle: 'Leadership and collaboration',
      items: skills.tools,
      icons: toolIcons,
      style: 'border-steelBlue/50 bg-steelBlue/15',
      chipStyle: 'bg-steelBlue/40 text-frostWhite',
    },
  ]

  return (
    <section id="skills" className="section-shell" aria-label="skills">
      <div className="section-heading">
        <p className="section-eyebrow">Capabilities</p>
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technologies I use to build and ship products.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <article
            key={category.title}
            className={`rounded-2xl border p-4 shadow-[0_10px_24px_rgba(0,0,0,0.2)] ${category.style}`}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-frostWhite/10 pb-3">
              <div>
                <h3 className="text-xl font-medium text-frostWhite">{category.title}</h3>
                <p className="text-xs text-skyBlue/85">{category.subtitle}</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-xs font-semibold ${category.chipStyle}`}>
                {category.items.length}
              </span>
            </div>

            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-2">
              {category.items.map((item: string, i: number) => (
                <SkillPill key={`${category.title}-${item}`} label={item} icon={category.icons[i]} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
