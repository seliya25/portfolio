import { getNavLinks } from '../../data/data-access/access.data'
import { useEffect, useMemo, useState } from 'react'

type NavItem = {
  label: string
  id: string
}

function toSectionId(refPath: string): string {
  const parts = refPath.split('/').filter(Boolean)
  const lastPart = parts[parts.length - 1] ?? ''
  return lastPart.trim().toLowerCase().replace(/\s+/g, '-')
}

function normalizeLabel(label: string): string {
  return label.trim().toLowerCase()
}

function buildNavItems(labels: string[], refs: string[]): NavItem[] {
  if (refs.length === 0) {
    return labels.map((label, index) => ({ id: index === 0 ? 'about' : `section-${index}`, label }))
  }

  const fallbackRef = refs[refs.length - 1]

  return labels.map((label, index) => {
    const expectedRef = refs[index] ?? fallbackRef

    if (normalizeLabel(label) === 'about') {
      return { label, id: 'about' }
    }

    return {
      label,
      id: toSectionId(expectedRef),
    }
  })
}

export default function NavBar() {
  const [activeSectionId, setActiveSectionId] = useState('about')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getHeaderOffset = (): number => {
    const header = document.getElementById('site-navbar')
    return (header?.offsetHeight ?? 0) + 12
  }

  const navData = useMemo(() => {
    try {
      return getNavLinks()
    } catch {
      return {
        links: ['about', 'skills', 'projects', 'contact'],
        refs: ['about', 'skills', 'projects', 'contact'],
      }
    }
  }, [])

  const navItems = useMemo(
    () => buildNavItems(navData.links, navData.refs),
    [navData.links, navData.refs],
  )

  useEffect(() => {
    const sectionIds = Array.from(new Set(navItems.map((item) => item.id)))

    const handleScroll = () => {
      const positionWithOffset = window.scrollY + 120

      for (let index = sectionIds.length - 1; index >= 0; index -= 1) {
        const id = sectionIds[index]
        const section = document.getElementById(id)

        if (section && section.offsetTop <= positionWithOffset) {
          setActiveSectionId(id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [navItems])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const onNavClick = (id: string) => {
    const section = document.getElementById(id)
    if (!section) {
      return
    }

    setActiveSectionId(id)
    setIsMobileMenuOpen(false)

    const targetTop = section.getBoundingClientRect().top + window.scrollY - getHeaderOffset()
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' })
  }

  return (
    <header
      id="site-navbar"
      className="fixed top-0 right-0 left-0 z-50 border-b border-mutedMediumBlue/35 bg-(--color-midnightBlue)/90 shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur"
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8" aria-label="main navigation">
        <a
          href="#about"
          onClick={(event) => {
            event.preventDefault()
            onNavClick('about')
          }}
          className="font-roboto text-xl font-bold uppercase tracking-[0.18em] text-skyBlue"
        >
          Portfolio
        </a>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center rounded-md border border-mutedMediumBlue/60 px-3 py-2 text-skyBlue transition hover:border-skyBlue/70 hover:text-frostWhite md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {isMobileMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>

        <ul className="hidden flex-wrap items-center justify-end gap-2 md:flex md:gap-3">
          {navItems.map((item, index) => {
            const isActive = item.id === activeSectionId

            return (
              <li key={`${item.label}-${index}`}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavClick(item.id)
                  }}
                  className={`inline-flex rounded-full border px-3 py-1.5 font-montserrat text-xs font-medium uppercase tracking-[0.14em] transition sm:text-sm ${
                    isActive
                      ? 'border-skyBlue bg-skyBlue/15 text-frostWhite'
                      : 'border-mutedMediumBlue/55 text-skyBlue hover:border-skyBlue/70 hover:text-frostWhite'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {isMobileMenuOpen && (
        <div id="mobile-nav-menu" className="border-t border-mutedMediumBlue/30 px-4 pb-4 md:hidden sm:px-6">
          <ul className="mt-3 grid gap-2">
            {navItems.map((item, index) => {
              const isActive = item.id === activeSectionId

              return (
                <li key={`mobile-${item.label}-${index}`}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      onNavClick(item.id)
                    }}
                    className={`flex w-full rounded-lg border px-4 py-2.5 font-montserrat text-sm font-medium uppercase tracking-[0.12em] transition ${
                      isActive
                        ? 'border-skyBlue bg-skyBlue/15 text-frostWhite'
                        : 'border-mutedMediumBlue/55 text-skyBlue hover:border-skyBlue/70 hover:text-frostWhite'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}