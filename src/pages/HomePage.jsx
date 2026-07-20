import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
// import PersonalProjects from '../components/PersonalProjects'
import Skills from '../components/Skills'
// import Blog from '../components/Blog'
import Education from '../components/Education'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      // Wait a tick for the page's own layout to settle before scrolling.
      requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
    }
  }, [location.hash])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        {/* <PersonalProjects /> */}
        <Skills />
        {/* <Blog /> */}
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
