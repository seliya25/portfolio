import { useEffect, useState } from 'react'
import LandingSection from './features/LandingSection'
import NavBar from './shared/components/NavBar'
import SkillsSection from './features/SkillsSection'
import ProjectsSection from './features/ProjectsSection'
import ContactSection from './features/ContactSection'
import Footer from './shared/components/Footer'
import Loader from './shared/components/Loader'

export default function App() {
  const [loaderActive, setLoaderActive] = useState(true)
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const deactivateTimer = window.setTimeout(() => {
      setLoaderActive(false)
    }, 1800)

    return () => {
      window.clearTimeout(deactivateTimer)
    }
  }, [])

  useEffect(() => {
    if (loaderActive) return

    const removeTimer = window.setTimeout(() => {
      setShowLoader(false)
    }, 520)

    return () => {
      window.clearTimeout(removeTimer)
    }
  }, [loaderActive])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-midnightBlue text-frostWhite">
      {showLoader ? <Loader active={loaderActive} /> : null}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-skyBlue/8 blur-3xl" />
        <div className="absolute bottom-8 right-0 h-56 w-56 rounded-full bg-mutedMediumBlue/10 blur-3xl" />
      </div>
      <NavBar />
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 pt-28 sm:gap-14 sm:px-6 lg:px-8">
        <LandingSection sectionId="about" />

        <SkillsSection />

        <ProjectsSection />

        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}