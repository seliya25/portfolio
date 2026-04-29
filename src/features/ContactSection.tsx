import { getProfile, getSocialLinks } from '@/data/data-access/access.data'
import { resolveImage } from '@/utils/resolveImages'

const fallbackProfile = {
  name: 'Achintha Dilhara',
  title: 'Computer Science Undergraduate',
  bio: '',
  profileImage: [] as string[],
}

const fallbackSocials = { name: [] as string[], path: [] as string[], link: [] as string[] }

/** Returns the primary icon path index for a given name index.
 *  socialLinks.json has 3 paths: [github1, github2, linkedin].
 *  name[0]=Github → path[0], name[1]=Linkedin → path[2]. */
function iconIndex(nameIdx: number, totalPaths: number): number {
  return nameIdx === 0 ? 0 : totalPaths - 1
}

/** Ensures a URL has a protocol prefix so it works as an <a href>. */
function ensureProtocol(url: string): string {
  if (!url) return '#'
  return url.startsWith('http') ? url : `https://${url}`
}

export default function ContactSection() {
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

  const socialItems = socials.name.map((name, i) => ({
    name,
    href: ensureProtocol(socials.link[i]),
    icon: resolveImage(socials.path[iconIndex(i, socials.path.length)]),
  }))

  return (
    <section
      id="contact"
      className="section-shell"
      aria-label="contact"
    >
      <div className="section-heading">
        <p className="section-eyebrow">Contact</p>
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">{profile.title} · open to opportunities and collaboration</p>
      </div>

      <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-md space-y-4">
          <p className="text-base leading-relaxed text-frostWhite/85">
            Hi, I'm{' '}
            <span className="font-semibold text-frostWhite">{profile.name}</span>. Whether you have
            a project idea, a question, or just want to say hello — my inbox is always open.
          </p>
          <p className="text-sm text-frostWhite/60">
            The best way to reach me is through LinkedIn or GitHub, or you can send me a direct
            email.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:min-w-55">
          {socialItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-mutedMediumBlue/40 bg-midnightBlue/45 px-4 py-3 text-sm font-medium text-frostWhite transition-colors hover:border-skyBlue/50 hover:bg-midnightBlue/65"
            >
              {item.icon && (
                <img src={item.icon} alt={item.name} className="h-5 w-5 shrink-0" />
              )}
              <span>{item.name}</span>
            </a>
          ))}

          <a
            href="mailto:sdewasurendra2003@gmail.com"
            className="flex items-center gap-3 rounded-xl border border-skyBlue/30 bg-skyBlue/10 px-4 py-3 text-sm font-semibold text-skyBlue transition-colors hover:bg-skyBlue/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>Send an Email</span>
          </a>
        </div>
      </div>
    </section>
  )
}
