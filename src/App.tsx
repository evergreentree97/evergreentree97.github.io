import { useEffect, useRef } from 'react'
import { Activities } from './components/Activities'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowIWork } from './components/HowIWork'
import { MoreWork } from './components/MoreWork'
import { Projects } from './components/Projects'
import { SideProjects } from './components/SideProjects'
import styles from './App.module.css'
import { attachSectionMotion } from './lib/sectionMotion'

export default function App() {
  const mainRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (mainRef.current) return attachSectionMotion(mainRef.current)
  }, [])
  return (
    <>
      <a className="skipLink" href="#main-content">본문으로 건너뛰기</a>
      <Header />
      <main id="main-content" className={styles.main} ref={mainRef}>
        <Hero />
        <div className={styles.experienceShell}>
          <div className={styles.contentShell}><Experience /></div>
        </div>
        <Projects />
        <div className={styles.toolsShell}>
          <div className={styles.contentShell}><HowIWork /></div>
        </div>
        <div className={styles.contentShell}>
          <SideProjects />
          <MoreWork />
          <Activities />
        </div>
      </main>
      <div className={styles.footerShell}><Footer /></div>
    </>
  )
}
