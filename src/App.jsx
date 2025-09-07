import React, {useEffect, useState, useRef} from 'react'
import styles from './App.module.css'
import ParticlesBackground from './components/ParticlesBackground/ParticlesBackground'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Timeline from './components/Timeline/Timeline'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import AOS from 'aos'

export default function App(){
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')
  const [loading, setLoading] = useState(true)
  const [showTop, setShowTop] = useState(false)
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
    localStorage.setItem('theme', theme)
  },[theme])

  useEffect(()=>{
    AOS.init({duration:700, once:true})
    // simulate loading
    const t = setTimeout(()=>{ setLoading(false); AOS.refresh(); }, 900)
    const onScroll = ()=> setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return ()=>{ clearTimeout(t); window.removeEventListener('scroll', onScroll) }
  },[])

  const scrollTop = ()=> window.scrollTo({top:0, behavior:'smooth'})

  return (
    <div className={styles.app}>
      <div id="loading" className={loading? '': 'hidden'}>
        <div className={styles.loader}>
          <div className={styles.logo}>SJ</div>
        </div>
      </div>

      <ParticlesBackground theme={theme} />
      <div className="container">
        <header className="header">
          <div className="logo"><div className={styles.brand}>Surjith Jayakumar</div></div>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <div className="socials">
              <a href="https://github.com/SURJITH2025" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
              <a href="https://www.linkedin.com/in/surjith-jayakumar-33385233a/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
              <a href="https://www.instagram.com/surjith00007/" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
            </div>
            <button className="themeToggle" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle theme">
              {theme==='dark' ? '🌙' : '☀️'}
            </button>
          </div>
        </header>

        <main>
          <Hero />
          <About />
          <Skills />
          <Timeline />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>

      {showTop && <div className="scrollTop" role="button" aria-label="Scroll to top" onClick={scrollTop}>↑</div>}
    </div>
  )
}
