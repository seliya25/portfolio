import { getProfile, getSkills } from '../../data/data-access/access.data'
import { resolveImagePaths } from '../../utils/resolveImages'

type LoaderProps = {
  active: boolean
}

const floatingIconMotions = ['floating-skill-orbit', 'floating-skill-drift', 'floating-skill-glide'] as const
const floatingIconSlots = [
  { position: 'left-[18%] top-[34%]', size: 'h-7 w-7', delay: '[animation-delay:0.10s]' },
  { position: 'left-[30%] top-[18%]', size: 'h-9 w-9', delay: '[animation-delay:0.42s]' },
  { position: 'left-[69%] top-[16%]', size: 'h-8 w-8', delay: '[animation-delay:0.76s]' },
  { position: 'left-[81%] top-[34%]', size: 'h-7 w-7', delay: '[animation-delay:1.05s]' },
  { position: 'left-[28%] top-[74%]', size: 'h-8 w-8', delay: '[animation-delay:1.31s]' },
  { position: 'left-[72%] top-[76%]', size: 'h-9 w-9', delay: '[animation-delay:1.66s]' },
]

const fallbackName = 'Portfolio'

function getLoaderName() {
  try {
    const profile = getProfile()
    return profile.name || fallbackName
  } catch {
    return fallbackName
  }
}

function getLoaderIcons() {
  try {
    const skills = getSkills()
    const iconPaths = [...skills.lnIcons, ...skills.framIcons, ...skills.toolIcons]
    const unique = [...new Set(iconPaths)].slice(0, floatingIconSlots.length)
    return resolveImagePaths(unique)
  } catch {
    return [] as string[]
  }
}

export default function Loader({ active }: LoaderProps) {
  const name = getLoaderName()
  const icons = getLoaderIcons()
  const nameCharacters = Array.from(name)

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${name} portfolio`}
      className={`fixed inset-0 z-50 grid place-items-center bg-midnightBlue/95 backdrop-blur-md transition-opacity duration-500 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <div className="relative h-80 w-80 max-h-[60vh] max-w-[88vw]">
        <div className="loader-core-pulse absolute inset-0 rounded-full bg-radial from-skyBlue/25 via-skyBlue/10 to-transparent blur-xl" aria-hidden="true" />
        <div className="loader-ring-spin absolute inset-[18%] rounded-full border border-skyBlue/20 border-t-skyBlue/85" aria-hidden="true" />
        {icons.map((icon, index) => {
          const slot = floatingIconSlots[index]
          const motion = floatingIconMotions[index % floatingIconMotions.length]

          if (!slot || !icon) {
            return null
          }

          return (
            <div key={`${icon}-${index}`} className={`absolute ${slot.position} ${slot.size} ${motion} ${slot.delay}`}>
              <span className="grid h-full w-full place-items-center rounded-xl border border-skyBlue/30 bg-midnightBlue/65 p-1.5 shadow-[0_12px_30px_rgba(74,127,167,0.25)]">
                <img src={icon} alt="" className="h-full w-full object-contain opacity-85" loading="lazy" />
              </span>
            </div>
          )
        })}

        <div className="absolute inset-0 grid place-items-center px-4 text-center">
          <div className="space-y-3">
            <p className="loader-status-flicker font-montserrat text-xs uppercase text-skyBlue/80">loading</p>
            <h1 className="font-roboto text-3xl font-semibold text-frostWhite sm:text-4xl" aria-label={name}>
              {nameCharacters.map((character, index) => (
                <span
                  key={`${character}-${index}`}
                  className="loader-letter-lift inline-block"
                  style={{ animationDelay: `${(index * 0.07).toFixed(2)}s` }}
                >
                  {character === ' ' ? '\u00A0' : character}
                </span>
              ))}
            </h1>
          </div>
        </div>
      </div>
    </div>
  )
}
