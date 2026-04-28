import { getProfile, getSocialLinks } from '@/data/data-access/access.data'
import { resolveImage } from '@/utils/resolveImages'

const fallbackProfile = { name: 'Achintha Dilhara', title: '', bio: '', profileImage: [] as string[] }
const fallbackSocials = { name: [] as string[], path: [] as string[], link: [] as string[] }

function ensureProtocol(url: string): string {
  if (!url) return '#'
  return url.startsWith('http') ? url : `https://${url}`
}

/** path layout: [github1, github2, linkedin] — pick main icon per name index */
function iconIndex(nameIdx: number, totalPaths: number): number {
  return nameIdx === 0 ? 0 : totalPaths - 1
}

export default function Footer() {
  let profile = fallbackProfile
  let socials = fallbackSocials

  try {
    profile = getProfile()
  } catch {
    profile = fallbackProfile
  }
  try {
    socials = getSocialLinks()
  } catch {
    socials = fallbackSocials
  }

  const year = new Date().getFullYear()

  const socialItems = socials.name.map((name, i) => ({
    name,
    href: ensureProtocol(socials.link[i]),
    icon: resolveImage(socials.path[iconIndex(i, socials.path.length)]),
  }))

  return (
    <footer
      className="border-t border-mutedMediumBlue/30 bg-midnightBlue/80 py-6 px-4"
      aria-label="site footer"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        {/* Brand */}
        <span className="text-sm font-medium text-frostWhite/70">
          © {year}{' '}
          <span className="text-frostWhite">{profile.name}</span>
        </span>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {socialItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              {item.icon ? (
                <img src={item.icon} alt={item.name} className="h-5 w-5" />
              ) : (
                <span className="text-sm text-skyBlue">{item.name}</span>
              )}
            </a>
          ))}
        </div>

        {/* Right tagline */}
        <span className="text-xs text-frostWhite/40">Built with React + Vite</span>
      </div>
    </footer>
  )
}
