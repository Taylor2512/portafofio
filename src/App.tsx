import { useEffect } from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Contact from './components/Contact/Contact'
import initRevealOnScroll from './hooks/useReveal'
import './App.css'

function App() {
  useEffect(() => {
    initRevealOnScroll()
  }, [])

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Hero data-reveal />
        <About />
        <Experience data-reveal />
        <Projects data-reveal />
        <Skills data-reveal />
        <Contact data-reveal />
      </main>
    </div>
  )
}

export default App
