import { getProfile } from '../data/data-access/access.data'
import { getSkills } from '../data/data-access/access.data'
import ProfileBIO from './ProfileBIO'
import ProfileImageCarousel from './ProfileImageCarousel'
import { resolveImagePaths } from '../utils/resolveImages'

type LandingSectionProps = {
  sectionId: string
}

const profileImageModules = import.meta.glob('/src/assets/images/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const fallbackProfile = {
  name: 'Profile unavailable',
  title: 'Portfolio',
  bio: 'Profile data could not be loaded at this time.',
  profileImage: [] as string[],
}

const floatingIconMotions = ['floating-skill-orbit', 'floating-skill-drift', 'floating-skill-glide'] as const
const floatingIconSizes = ['h-7 w-7', 'h-8 w-8', 'h-9 w-9'] as const
const floatingIconAnchors = [
  { left: 4, top: 12 },
  { left: 12, top: 58 },
  { left: 20, top: 24 },
  { left: 29, top: 66 },
  { left: 38, top: 10 },
  { left: 46, top: 50 },
  { left: 55, top: 28 },
  { left: 63, top: 64 },
  { left: 72, top: 14 },
  { left: 80, top: 56 },
  { left: 88, top: 30 },
  { left: 93, top: 68 },
]

const profileFloatingAnchors = [
  { left: '22%', top: '18%' },
  { left: '48%', top: '12%' },
  { left: '78%', top: '20%' },
  { left: '18%', top: '52%' },
  { left: '82%', top: '54%' },
  { left: '34%', top: '84%' },
  { left: '66%', top: '86%' },
]

const fallbackSkills = {
  lnIcons: [] as string[],
  framIcons: [] as string[],
  toolIcons: [] as string[],
}

function resolveProfileImage(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return profileImageModules[normalizedPath] ?? normalizedPath
}

export default function LandingSection({ sectionId }: LandingSectionProps) {
  let profileData = fallbackProfile
  let skillsData = fallbackSkills

  try {
    profileData = getProfile()
  } catch {
    profileData = fallbackProfile
  }

  try {
    skillsData = getSkills()
  } catch {
    skillsData = fallbackSkills
  }

  const resolvedImages = profileData.profileImage.map(resolveProfileImage)
  const primaryProfileImage = resolvedImages[0]
  const floatingSkillIcons = resolveImagePaths([
    ...skillsData.lnIcons,
    ...skillsData.framIcons,
    ...skillsData.toolIcons,
  ])

  const floatingItems = Array.from({ length: floatingIconAnchors.length }, (_, index) => {
    const anchor = floatingIconAnchors[index]
    const icon = floatingSkillIcons[index % floatingSkillIcons.length]
    const top = `${anchor.top + ((index % 2 === 0 ? 1 : -1) * ((index * 3) % 4))}%`
    const left = `${anchor.left + ((index % 2 === 0 ? -1 : 1) * ((index * 2) % 3))}%`
    const size = floatingIconSizes[index % floatingIconSizes.length]
    const motion = floatingIconMotions[(index + 1) % floatingIconMotions.length]
    const delay = `${((index * 0.37) % 2.8).toFixed(2)}s`

    return {
      icon,
      top,
      left,
      size,
      motion,
      delay,
      key: `floating-skill-${index}`,
    }
  })

  const renderFloatingIcons = (opacityClass = 'opacity-70') => {
    if (!floatingSkillIcons.length) return null

    return floatingItems.map((item) => {
      if (!item.icon) return null

      return (
        <div
          key={item.key}
          className={`absolute ${item.size} ${item.motion}`}
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
          }}
        >
          <div className="rounded-lg p-1">
            <img src={item.icon} alt="" className={`h-full w-full object-contain ${opacityClass}`} loading="lazy" />
          </div>
        </div>
      )
    })
  }

  const profileFloatingItems = profileFloatingAnchors.map((anchor, index) => {
    const icon = floatingSkillIcons[index % floatingSkillIcons.length]
    const size = floatingIconSizes[(index + 1) % floatingIconSizes.length]
    const motion = floatingIconMotions[index % floatingIconMotions.length]
    const delay = `${((index * 0.41) % 2.2).toFixed(2)}s`

    return {
      icon,
      size,
      motion,
      delay,
      top: anchor.top,
      left: anchor.left,
      key: `profile-floating-skill-${index}`,
    }
  })

  return (
    <section
      id={sectionId}
      className="section-shell relative isolate  grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]"
      aria-label="about"
    >
      <div className="relative z-20 space-y-6 pt-8">
        <div className="pointer-events-none absolute -top-20 left-0 right-0 z-0 h-28" aria-hidden="true">
          {renderFloatingIcons('opacity-65')}
        </div>

        <div className="relative z-20">
          <ProfileBIO
            name={profileData.name}
            title={profileData.title}
            bio={profileData.bio}
            mobileAvatarSrc={primaryProfileImage}
          />
        </div>

        <div className="relative z-20 flex items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md border border-skyBlue/50 bg-skyBlue/15 px-4 py-2 text-sm font-semibold text-frostWhite shadow-md transition hover:bg-skyBlue/20"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-mutedMediumBlue px-4 py-2 text-sm font-medium text-skyBlue transition hover:border-skyBlue/70 hover:bg-mutedMediumBlue/10"
          >
            Contact
          </a>
        </div>
      </div>

      <div className="relative z-20 hidden items-center justify-center md:flex">
        <div className="pointer-events-none absolute -inset-1 rounded-xl bg-linear-to-br from-[rgba(74,127,167,0.08)] to-[rgba(179,207,229,0.03)] blur-2xl" />
        <div className="relative w-full max-w-md rounded-xl p-3">
          <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden="true">
            {profileFloatingItems.map((item) => {
              if (!item.icon) return null

              return (
                <div
                  key={item.key}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${item.size} ${item.motion}`}
                  style={{
                    top: item.top,
                    left: item.left,
                    animationDelay: item.delay,
                  }}
                >
                  <div className="rounded-lg p-1">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-full w-full object-contain opacity-70 drop-shadow-[0_0_10px_rgba(74,127,167,0.45)]"
                      loading="lazy"
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="relative z-10 overflow-hidden rounded-lg">
            <ProfileImageCarousel images={resolvedImages} altPrefix={profileData.name} />
          </div>
        </div>
      </div>
    </section>
  )
}